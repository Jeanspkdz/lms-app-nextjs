"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/format";
import { Course } from "@prisma/client";
import { toast } from "sonner";
import axios from "axios";

interface CourseEnrollButtonProps {
  price: Course["price"];
  courseId: string;
}

export const CourseEnrollButton = ({ courseId, price }: CourseEnrollButtonProps) => {
  const [isLoading, setIsLoading] = useState(false);

  const handlePayment = async () => {
    try {
      setIsLoading(true);

      const { data } = await axios.post(`/api/courses/${courseId}/checkout`);
      window.location.assign(data.url);
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Button className="w-full md:w-auto" onClick={handlePayment} disabled={isLoading}>
      Enroll for {formatPrice(price!)}
    </Button>
  );
};
