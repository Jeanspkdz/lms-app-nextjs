import { db } from "@/lib/db";
import { Categories } from "./_components/categories";
import { SearchInput } from "@/components/search-input";


export default async function SearchPage() {
  const categories = await db.category.findMany({
    orderBy: {
      name: "asc",
    },
  });

  return (
    <div className="p-6">
      <div className="md:hidden block mb-6">
        <SearchInput/>
      </div>

      <div>
        <Categories items={categories} />
      </div>
    </div>
  );
}
