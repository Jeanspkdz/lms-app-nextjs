"use client";

import { ourFileRouter } from "@/app/api/uploadthing/core";
import { UploadDropzone } from "@/lib/uploadthing";
import { toast } from "sonner";

interface FileUploadProps {
  onChange: (url?: string) => void; // To update url in backend
  endpoint: keyof typeof ourFileRouter;
}

export const FileUpload = ({ onChange, endpoint }: FileUploadProps) => {
  return (
    <UploadDropzone
      endpoint={endpoint}
      onClientUploadComplete={(res) => {
        // Use UploadThing v7's app-specific file URL.
        onChange(res?.[0].ufsUrl);
      }}
      onUploadError={(error) => {
        toast.error(error.message);
      }}
    />
  );
};
