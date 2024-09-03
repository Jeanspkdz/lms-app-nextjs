import { db } from "@/lib/db";
import { Course, Purchase } from "@prisma/client";

type PurchaseWithCourse = Purchase & {
  course: Course;
};

const getRevenueByCourses = (purchases: PurchaseWithCourse[]) => {
  const groupedCourses: {[courseTitle: string] : number} = {}

  for(let purchase of purchases){
    let courseTitle = purchase.course.title
    console.log(purchase.course.price);
    

    if(!groupedCourses[courseTitle]) {
      groupedCourses[courseTitle] = 0
    } 
    groupedCourses[courseTitle] += purchase.course.price!
    
  }

  return groupedCourses;
};

export const getAnalytics = async (userId: string) => {
  try {
    const purchases = await db.purchase.findMany({
      where: {
        course: {
          userId, // The owner of the course,not the person who purchased it
        },
      },
      include: {
        course: true,
      },
    });

    const coursesTotalRevenues = getRevenueByCourses(purchases);
    

    const data = Object.entries(coursesTotalRevenues).map(([courseTitle, total]) => ({
      name: courseTitle,
      total: total,
    }));

    const totalRevenue = data.reduce((accumulated, current) => current.total! + accumulated, 0)
    const totalSales = purchases.length

    return {
      data,
      totalRevenue,
      totalSales,
    }

  } catch (error) {
    console.log("[GET_ANALYTICS]" ,error);
    return {
      data: [],
      totalRevenue: 0,
      totalSales: 0,
    };
  }
};
