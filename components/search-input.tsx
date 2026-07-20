"use client";

import { useEffect, useState } from "react";
import { usePathname, useSearchParams, useRouter } from "next/navigation";
import qs from "query-string";
import { Search } from "lucide-react";
import { Input } from "./ui/input";
import { useDebounce } from "@/hooks/use-debounce";

export const SearchInput = () => {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();

  const currentCategoryId = searchParams.get("categoryId");

  const [value, setValue] = useState("");
  const debounceValue = useDebounce(value);

  // TODO: a posibble Custom HOOK ?
  useEffect(() => {
    const url = qs.stringifyUrl(
      {
        url: pathname,
        query: {
          categoryId: currentCategoryId,
          title: debounceValue,
        },
      },
      { skipEmptyString: true, skipNull: true },
    );

    router.push(url);
  }, [debounceValue, pathname, currentCategoryId, router]);

  return (
    <div className="relative">
      <Search className="absolute top-3 left-3 h-4 w-4" />
      <Input
        className="pl-10 rounded-full bg-slate-100 focus-visible:ring-slate-200"
        placeholder="Buscar un curso"
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
        }}
      />
    </div>
  );
};
