"use client";

import { cn } from "@/lib/utils";
import qs from "query-string";
import { Category } from "@prisma/client";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { IconType } from "react-icons/lib";

interface CategoryItemProps {
  data: Category;
  value: Category["id"];
  icon: IconType;
}

export const CategoryItem = ({
  data,
  value,
  icon: Icon,
}: CategoryItemProps) => {

  const router = useRouter()
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const currentCategoryId = searchParams.get("categoryId") ?? "";
  const currentTitle = searchParams.get("title") ?? "";
  const isSelected =  currentCategoryId === value;

  const handleClick = () => {
    const url = qs.stringifyUrl(
      {
        url: pathname,
        query: {
          title: currentTitle,
          categoryId: isSelected ? null : value,
        },
      },
      { skipEmptyString: true, skipNull: true }
    );

    router.replace(url)
  };

  return (
    <button
      className={cn(
        "py-2 px-3 flex gap-1.5 items-center text-sm rounded-full border border-slate-200 hover:border-sky-700 transition-colors",
        isSelected && "border-sky-700 bg-sky-200/20 text-sky-800"
      )}
      onClick={handleClick}
    >
      <Icon size={20} />
      <span className="truncate">{data.name}</span>
    </button>
  );
};
