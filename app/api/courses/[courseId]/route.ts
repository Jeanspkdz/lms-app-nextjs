import Mux from "@mux/mux-node";
import { db } from "@/lib/db";
import { auth } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";

const mux = new Mux({
  tokenId: process.env.MUX_TOKEN_ID,
  tokenSecret: process.env.MUX_TOKEN_SECRET,
});

export async function PATCH(req:NextRequest, {params}: {params: Promise<{courseId : string}>}) {
  try {
    const {userId} = await auth()
    const {courseId} = await params
    //JSON from Axios 
    const values = await req.json()

    if(!userId){
      return new NextResponse("Unauthorized" , {status: 401})
    }

    const course = await db.course.update({
      where: {
        id: courseId,
        userId: userId
      },
      data: {
        ...values
      }
    })

    return NextResponse.json(course)

    
  } catch (error) {
    console.log("[COURSE_ID]" , error);
    return new NextResponse("Internal Error", {status: 500})
  }
}


export async function DELETE(req:NextRequest, {params} : {params : Promise<{courseId: string}>}) {
  
  try {
    const {userId} = await auth()
    const {courseId} = await params

    if(!userId){
      return new NextResponse("Unauthorized" , {status: 401})
    }


    const course = await db.course.findUnique({
      where: {
        id: courseId,
        userId,
      },
      include: {
        chapters: {
          include: {
            muxData: true
          }
        }
      }
    })

    if(!course){
      return new NextResponse("Not Found" , {status: 404})
    }

    //Clean up chapter's videos
    course.chapters.forEach(async chapter => {
      if(chapter.muxData?.assetId){
        await mux.video.assets.delete(chapter.muxData?.assetId)
      }
    }) 

    const deletedCourse = await db.course.delete({
      where: {
        id: courseId,
      }
    })

    return NextResponse.json(deletedCourse)

  } catch (error) {
    console.log("[DELETE_COURSE_ID]" , error);
    return new NextResponse("Internal Error", {status: 500})
  }
}
