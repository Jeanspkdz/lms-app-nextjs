import { db } from "@/lib/db";
import { Categories } from "./_components/categories";
import { SearchInput } from "@/components/search-input";
import { getCourses } from "@/actions/get-courses";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { CoursesList } from "@/components/courses-list";


interface SearchPageProps {
  searchParams: {
    title?: string,
    categoryId?: string
  }
}

export default async function SearchPage({searchParams}: SearchPageProps) {
  const {userId} = auth()
  if(!userId){
    redirect("/")
  }

  const categories = await db.category.findMany({
    orderBy: {
      name: "asc",
    },
  });

  const courses = await getCourses({
    userId,
    ...searchParams
  })

  return (
    <div className="p-6">
      <div className="md:hidden block mb-6">
        <SearchInput/>
      </div>

      <div>
        <Categories items={categories} />

        <CoursesList items={courses!}/>
      </div>
    </div>
  );
}
