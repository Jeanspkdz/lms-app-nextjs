"use client"

import { Button } from "@/components/ui/button"
import { formatPrice } from "@/lib/format"
import { Course } from "@prisma/client"


interface CourseEnrollButtonProps {
  price: Course["price"]
  courseId: string
}


export const CourseEnrollButton = ({courseId, price} : CourseEnrollButtonProps) => {
  return (
    <Button className="w-full md:w-auto">
      Enroll for {formatPrice(price!)}
    </Button>
  )
}
