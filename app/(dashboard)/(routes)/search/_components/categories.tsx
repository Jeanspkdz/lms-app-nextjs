"use client";

import { Category } from "@prisma/client";
import { CategoryItem } from "./category-item";

import {
  FcMusic,
  FcOldTimeCamera,
  FcSportsMode,
  FcSalesPerformance,
  FcMultipleDevices,
  FcFilmReel,
  FcEngineering,
  FcFolder,
} from "react-icons/fc";
import { IconType } from "react-icons/lib";

const iconsMap: Record<Category["name"], IconType> = {
  "Computer Science": FcMultipleDevices,
  Music: FcMusic,
  Fitness: FcSportsMode,
  Photography: FcOldTimeCamera,
  Accounting: FcSalesPerformance,
  Engineering: FcEngineering,
  Filming: FcFilmReel,
  "Ciencias de la Computación": FcMultipleDevices,
  Música: FcMusic,
  "Entrenamiento físico": FcSportsMode,
  Fotografía: FcOldTimeCamera,
  Contabilidad: FcSalesPerformance,
  Ingeniería: FcEngineering,
  "Producción audiovisual": FcFilmReel,
};

interface CategoriesProps {
  items: Category[];
}

export const Categories = ({ items }: CategoriesProps) => {
  return (
    <div className="flex gap-4 flex-wrap justify-center mb-6">
      {items.map((item) => (
        <CategoryItem
          data={item}
          key={item.id}
          value={item.id}
          icon={iconsMap[item.name] ?? FcFolder}
        />
      ))}
    </div>
  );
};
