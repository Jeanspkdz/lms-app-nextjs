"use client";

import { Layout, Compass, List, BarChart, Sparkles } from "lucide-react";
import { SidebarItem } from "./sidebar-item";
import { usePathname } from "next/navigation";

const guestRoutes = [
  {
    icon: Layout,
    label: "Home",
    href: "/",
  },
  {
    icon: Compass,
    label: "Explore",
    href: "/search",
  },
  {
    icon: Sparkles,
    label: "AI Assistant",
    href: "/assistant",
  },
];

const teacherRoutes = [
  {
    icon: List,
    label: "Courses",
    href: "/teacher/courses",
  },
  {
    icon: BarChart,
    label: "Analytics",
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
