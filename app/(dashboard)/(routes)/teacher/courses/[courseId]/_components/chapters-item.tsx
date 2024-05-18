import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Chapter } from "@prisma/client";
import { Grip, Pencil } from "lucide-react";

interface ChaptersItemProps {
  chapter: Chapter;
  onEdit: (id: string) => void;
}

export const ChaptersItem = ({ chapter , onEdit}: ChaptersItemProps) => {
  const {
    setNodeRef,
    attributes,
    listeners,
    transform,
    transition,
    isDragging,
    isSorting,
  } = useSortable({
    id: chapter.id,
    data: {
      chapter,
    },
  });

  const style = {
    transition,
    transform: CSS.Transform.toString(transform),
  };

  return (
    <div
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      className={cn(
        "flex items-center gap-x-2 text-sm bg-slate-200 border-slate-300/25 border text-slate-700 rounded-md min-h-12 h-12",
        isDragging && "border-slate-400  opacity-45 border",
        chapter.isPublished && "border-r-sky-200 bg-sky-200/50"
      )}
      style={style}
    >
      {!isDragging && (
        <>
          <div
            className={cn(
              "px-2 py-3 border-r border-r-slate-300 hover:bg-slate-300 rounded-l-md transition ",
              chapter.isPublished && "border-r-sky-200 hover:bg-sky-200"
            )}
          >
            <Grip className="w-5 h-5" />
          </div>

          <p className={cn(chapter.isPublished && "text-sky-700")}>{chapter.title}</p>

          <div className="ml-auto pr-2 flex items-center gap-x-2">
            {chapter.isFree && <Badge>Free</Badge>}

            <Badge
              className={cn(
                "bg-slate-500",
                chapter.isPublished && "bg-sky-700"
              )}
            >
              {chapter.isPublished ? "Published" : "Draft"}
            </Badge>

            <Pencil className="w-4 h-4 hover:opacity-75 transition-opacity" onClick={() => {onEdit(chapter.id)}}/>
          </div>
        </>
      )}
    </div>
  );
};
