import { db } from "@/lib/db";
import { Categories } from "./_components/categories";
import { SearchInput } from "@/components/search-input";
import { getCourses } from "@/actions/get-courses";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { CoursesList } from "@/components/courses-list";
import { Suspense } from "react";

interface SearchPageProps {
  searchParams: Promise<{
    title?: string;
    categoryId?: string;
  }>;
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { userId } = await auth.protect();
  const resolvedSearchParams = await searchParams;
  if (!userId) {
    redirect("/");
  }

  const categories = await db.category.findMany({
    orderBy: {
      name: "asc",
    },
  });

  const courses = await getCourses({
    userId,
    ...resolvedSearchParams,
  });

  return (
    <div className="p-6">
      <div className="md:hidden block mb-6">
          <SearchInput />
        {/* <Suspense fallback={<p>Cargando buscador...</p>}> */}
        {/* </Suspense> */}
      </div>

      <div>
        {/* <Suspense fallback={null}> */}
        <Categories items={categories} />
        {/* </Suspense> */}

        <CoursesList items={courses!} />
      </div>
    </div>
  );
}
