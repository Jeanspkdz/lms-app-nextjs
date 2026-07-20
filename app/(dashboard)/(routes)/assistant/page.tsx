import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

import { CourseAssistant } from "./_components/course-assistant";

export default async function AssistantPage() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/");
  }

  return (
    <div className="mx-auto flex h-[calc(100dvh-80px)] max-w-5xl flex-col overflow-hidden px-4 py-4 sm:px-6 sm:py-6">
      <CourseAssistant />
    </div>
  );
}
