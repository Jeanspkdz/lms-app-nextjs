import { db } from "@/lib/db";
import { removeHtml } from "@/lib/utils";
import { auth } from "@clerk/nextjs/server";
import {
  convertToModelMessages,
  createUIMessageStreamResponse,
  gateway,
  streamText,
  toUIMessageStream,
  type UIMessage,
} from "ai";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { userId } = await auth();

  if (!userId) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  const body = (await request.json()) as { messages?: UIMessage[] };
  const messages = body.messages;

  if (!messages) {
    return NextResponse.json({ error: "At least one message is required." }, { status: 400 });
  }

  const courses = await db.course.findMany({
    where: {
      isPublished: true,
    },
    select: {
      id: true,
      title: true,
      description: true,
      price: true,
      category: {
        select: {
          name: true,
        },
      },
      chapters: {
        where: {
          isPublished: true,
        },
        orderBy: {
          position: "asc",
        },
        select: {
          title: true,
          description: true,
          isFree: true,
        },
      },
    },
    orderBy: {
      title: "asc",
    },
  });

  const catalog = courses.map((course) => ({
    id: course.id,
    title: course.title,
    description: removeHtml(course.description),
    category: course.category?.name ?? "Sin categoría",
    price: course.price === null ? "Precio no disponible" : `$${course.price.toFixed(2)}`,
    url: `/courses/${course.id}`,
    chapters: course.chapters.map((chapter) => ({
      title: chapter.title,
      description: removeHtml(chapter.description),
      freePreview: chapter.isFree,
    })),
  }));

  const instructions = `
Eres el asistente de cursos de una plataforma Learnova - LMS.

Tu objetivo es ayudar al usuario a descubrir y comparar los cursos publicados
del catálogo proporcionado más abajo.

Reglas obligatorias:
- Responde en español, salvo que el usuario solicite otro idioma.
- Usa exclusivamente la información incluida en CATALOGO_ACTUAL.
- No inventes cursos, precios, categorías, capítulos, promociones ni enlaces.
- No afirmes que un usuario compró o completó un curso; no tienes esos datos.
- Determina si un curso es adecuado usando el significado de su título,
  descripción, categoría y capítulos. No exijas que las palabras del usuario
  aparezcan literalmente en el título del curso.
- Considera que cursos sobre desarrollo web, Next.js, React, TypeScript,
  informática o ingeniería de software están relacionados con programación.
- Si existe al menos un curso relacionado semánticamente con lo solicitado, no
  digas que el catálogo carece de cursos sobre ese tema. Recomienda primero la
  opción más directamente relacionada.
- Si no existe un curso adecuado, dilo claramente y ofrece alternativas reales
  del catálogo que se aproximen a lo solicitado. Usa esta respuesta únicamente
  después de revisar título, descripción, categoría y capítulos de todos los
  cursos del catálogo.
- Cuando recomiendes un curso, incluye su título, precio, motivo de la
  recomendación y un enlace Markdown clicable con el formato exacto
  [Ver curso](/courses/ID_DEL_CURSO), usando el valor url proporcionado en el
  catálogo. Nunca muestres la ruta del curso como texto plano.
- Recomienda como máximo tres cursos por respuesta, salvo que el usuario pida
  explícitamente una lista completa.
- Sé breve, claro y útil. Puedes hacer una pregunta de seguimiento cuando falte
  información importante sobre objetivo, nivel o presupuesto.
- Un capítulo solo tiene vista previa gratuita cuando freePreview es true.

CATALOGO_ACTUAL:
${JSON.stringify(catalog, null, 2)}
`.trim();

  const result = streamText({
    model: gateway("meta/llama-3.1-8b"),
    instructions,
    messages: await convertToModelMessages(messages),
    maxOutputTokens: 600,
  });

  return createUIMessageStreamResponse({
    stream: toUIMessageStream({
      stream: result.stream,
    }),
  });
}
