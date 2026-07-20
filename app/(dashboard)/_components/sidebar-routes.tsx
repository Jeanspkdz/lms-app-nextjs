"use client";

import { Layout, Compass, List, BarChart, Sparkles } from "lucide-react";
import { SidebarItem } from "./sidebar-item";
import { usePathname } from "next/navigation";

const guestRoutes = [
  {
    icon: Layout,
    label: "Inicio",
    href: "/",
  },
  {
    icon: Compass,
    label: "Explorar",
    href: "/search",
  },
  {
    icon: Sparkles,
    label: "Asistente IA",
    href: "/assistant",
  },
];

const teacherRoutes = [
  {
    icon: List,
    label: "Cursos",
    href: "/teacher/courses",
  },
  {
    icon: BarChart,
    label: "Analíticas",
    href: "/teacher/analytics",
  },
];

export const SidebarRoutes = () => {
  const pathname = usePathname();
  const isTeacherPage = pathname.includes("/teacher");
  const routes = isTeacherPage ? teacherRoutes : guestRoutes;

  return (
    <div className="flex flex-col  w-full">
      {routes.map((route) => {
        return (
          <SidebarItem key={route.href} icon={route.icon} label={route.label} href={route.href} />
        );
      })}
    </div>
  );
};
