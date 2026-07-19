import { NavbarRoutes } from "@/components/navbar-routes";
import { Chapter, Course, UserProgress } from "@prisma/client";
import { CourseMobileSidebar } from "./course-mobile-sidebar";

interface CourseNavbarProps {
  course: Course & {
    chapters: (Chapter & {
      userProgress: UserProgress[] | null; // it contains an array with only one item
    })[];
  };
  progressCount: number;
  creatorName: string;
}

export const CourseNavbar = ({
  course,
  progressCount,
  creatorName,
}: CourseNavbarProps) => {
  return (
    <div className="p-4 border-b h-full flex items-center shadow-xs">
      <CourseMobileSidebar
        course={course}
        progressCount={progressCount}
        creatorName={creatorName}
      />
      <NavbarRoutes/>
    </div>
  );
};
