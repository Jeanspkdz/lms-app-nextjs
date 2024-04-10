"use client"

import { ourFileRouter } from "@/app/api/uploadthing/core"
import { UploadDropzone } from "@/lib/uploadthing"
import { toast } from "sonner"

interface FileUploadProps {
  onChange: (url? : string) => void // To update url in backend
  endpoint: keyof typeof ourFileRouter
}

export const FileUpload = ({onChange, endpoint}: FileUploadProps) => {
  return (
    <UploadDropzone
      endpoint={endpoint}
      onClientUploadComplete={(res, ) => {
        console.log(res);
        
        onChange(res?.[0].url)
      }}
      onUploadError={(error) => {
        toast.error(error.message)
      }}
    />
  )
}
