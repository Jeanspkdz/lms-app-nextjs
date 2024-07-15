import { Category, Chapter, Course, Purchase } from "@prisma/client";
import { CourseCard } from "./course-card";

type CoursesWithCategoryWithProgress = Course & {
  category: Category | null;
  chapters: { id: Chapter["id"] }[];
  progress: null | number;
};

interface CoursesListProps {
  items: CoursesWithCategoryWithProgress[];
}

export const CoursesList = ({ items }: CoursesListProps) => {
  return (
    <div >
      {items.length > 0 ? (
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {items.map((item) => (
            <CourseCard
              key={item.id}
              id={item.id}
              title={item.title}
              price={item.price}
              imageUrl={item.imageUrl}
              category={item.category?.name!}
              progress={item.progress}
              chaptersLength={item.chapters.length}
            />
          ))}
        </div>
      ) : (
        <p className="text-center text-sm text-muted-foreground mt-10">
          No Courses Found
        </p>
      )}
    </div>
  );
};
