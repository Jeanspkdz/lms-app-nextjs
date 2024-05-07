import { db } from "@/lib/db";
import { auth } from "@clerk/nextjs";

export async function isAuth() {
  const { userId } = auth();
  if (!userId) return false;
  return userId;
}

export async function isCourseOwner({
  userId,
  courseId,
}: {
  userId: string;
  courseId: string;
}) {
  const ownCourse = await db.course.findUnique({
    where: {
      id: courseId,
      userId,
    },
  });
  if (!ownCourse) return false;

  return ownCourse;
}

