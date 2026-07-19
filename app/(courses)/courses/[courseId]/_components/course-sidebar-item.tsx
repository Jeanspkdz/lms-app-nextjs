"use client";

import { cn } from "@/lib/utils";
import { Chapter } from "@prisma/client";
import { CheckCircle, Lock, PlayCircle } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface CourseSidebarItemProps {
  id: Chapter["id"];
  label: Chapter["title"];
  isCompleted: boolean;
  isLocked: boolean;
  courseId: Chapter["courseId"];
}

export const CourseSidebarItem = ({
  id,
  label,
  isCompleted,
  isLocked,
  courseId,
}: CourseSidebarItemProps) => {
  const pathname = usePathname();

  //Dynamic icon
  const Icon = isLocked ? Lock : isCompleted ? CheckCircle : PlayCircle;

  const isActive = pathname.includes(id);

  return (
    <Link
      href={`/courses/${courseId}/chapters/${id}`}
      className={cn(
        "flex items-center gap-x-2 text-slate-500 text-sm font-medium pl-6 transition-colors hover:text-slate-600 hover:bg-slate-300/20",
        isActive &&
          "text-slate-700 bg-slate-200 hover:bg-slate-200/20 hover:text-slate-700",
        isCompleted && "text-emerald-700 hover:text-emerald-600",
        isActive && isCompleted && "bg-emerald-200/20"
      )}
    >
      <div className="flex items-center gap-x-2 py-4">
        <Icon
          size={22}
          className={cn(
            "text-slate-500",
            isActive && "text-slate-700",
            isCompleted && "text-emerald-700"
          )}
        />
        <h2>{label}</h2>
      </div>

      <div
        className={cn(
          "ml-auto opacity-0 border-2 border-slate-700 h-full transition-colors",
          isActive && "opacity-100",
          isCompleted && "border-emerald-700"
        )}
      ></div>
    </Link>
  );
};
