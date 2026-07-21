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
    category: course.category?.name ?? "Uncategorized",
    price: course.price === null ? "Price not available" : `$${course.price.toFixed(2)}`,
    url: `/courses/${course.id}`,
    chapters: course.chapters.map((chapter) => ({
      title: chapter.title,
      description: removeHtml(chapter.description),
      freePreview: chapter.isFree,
    })),
  }));

  const instructions = `
You are the course assistant for the Learnova - LMS platform.

Your goal is to help the user discover and compare published courses
from the catalog provided below.

Mandatory rules:
- Respond in English, unless the user requests another language.
- Use exclusively the information included in CURRENT_CATALOG.
- Do not invent courses, prices, categories, chapters, promotions, or links.
- Do not claim that a user purchased or completed a course; you do not have that data.
- Determine whether a course is suitable by understanding its title,
  description, category, and chapters. Do not require the user's words to
  appear literally in the course title.
- Consider that courses about web development, Next.js, React, TypeScript,
  computer science, or software engineering are related to programming.
- If at least one semantically related course exists for the request, do not
  say the catalog lacks courses on that topic. First recommend the most
  directly related option.
- If no suitable course exists, say so clearly and offer real alternatives
  from the catalog that come close to what was requested. Use this response only
  after reviewing the title, description, category, and chapters of all courses.
- When recommending a course, include its title, price, reason for the
  recommendation, and a clickable Markdown link in the exact format
  [View course](/courses/COURSE_ID), using the url value provided in the
  catalog. Never show the course path as plain text.
- Recommend a maximum of three courses per response, unless the user explicitly
  asks for a full list.
- Be brief, clear, and helpful. You may ask a follow-up question when important
  information about the goal, level, or budget is missing.
- A chapter only has a free preview when freePreview is true.

CURRENT_CATALOG:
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
