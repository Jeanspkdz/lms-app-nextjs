import { Sheet , SheetTrigger, SheetContent} from "@/components/ui/sheet"
import { Chapter, Course, UserProgress } from "@prisma/client";
import { Menu } from "lucide-react";
import { CourseSidebar } from "./course-sidebar";

interface CourseMobileSidebar {
  course: Course & {
    chapters: (Chapter & {
      userProgress: UserProgress[] | null; // it contains an array with only one item
    })[];
  };
  progressCount: number;
  creatorName: string;
}


export const CourseMobileSidebar = ({
  course,
  progressCount,
  creatorName,
}: CourseMobileSidebar) => {
  return (
    <div>
      <Sheet>
        <SheetTrigger className="md:hidden pr-4 hover:opacity-75">
          <Menu/>
        </SheetTrigger>

        <SheetContent side={"left"} className="p-0 max-w-72">
          <CourseSidebar
            course={course}
            progressCount={progressCount}
            creatorName={creatorName}
          />
        </SheetContent>
      </Sheet>

    </div>
  )
}
