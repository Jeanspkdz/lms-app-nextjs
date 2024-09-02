import { Course, Category } from "@prisma/client";
import Image from "next/image";
import Link from "next/link";
import { IconBadge } from "./icon-badge";
import { BookOpen } from "lucide-react";
import { formatPrice } from "@/lib/format";
import { CourseProgress } from "./course-progress";

type CourseCard = Required<Pick<Course, "id" | "title" | "imageUrl" | "price">>;

interface CourseCardProps extends CourseCard {
  chaptersLength: number;
  progress: number | null;
  category: Category["name"];
}

export const CourseCard = ({
  id,
  title,
  imageUrl,
  price,
  chaptersLength,
  progress,
  category,
}: CourseCardProps) => {
  return (
    <Link href={`/courses/${id}`}>
      <article className="group hover:shadow-sm transition overflow-hidden border rounded-lg p-3 h-full">
        <div className="relative w-full aspect-video rounded-md overflow-hidden">
          <Image fill className="object-cover" alt={title} src={imageUrl!} />
        </div>

        <div className="flex flex-col pt-2">
          <div className="text-lg md:text-base font-medium grop-hover:text-sky-700 transition-colors line-clamp-2">
            {title}
          </div>

          <span className="text-xs text-muted-foreground">{category}</span>

          <div className="my-3 flex items-center gap-x-2 text-sm md:text-xs">
            <div className="flex items-center gap-x-1 text-slate-500">
              <IconBadge size={"sm"} icon={BookOpen} />
              <span>{`${chaptersLength} ${
                chaptersLength === 1 ? "Chapter" : "Chapters"
              }`}</span>
            </div>
          </div>

          {progress !== null ? (
            <CourseProgress
              value={progress}
              size="sm"
              variant={progress === 100 ? "success" : "default"}
            />
          ) : (
            <span className="text-md md:text-sm font-medium text-slate-700">{formatPrice(price!)}</span>
          )}
        </div>
      </article>
    </Link>
  );
};
