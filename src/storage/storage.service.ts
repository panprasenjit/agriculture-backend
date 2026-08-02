import supabase from "../config/supabase";

interface UploadResult {
  publicUrl: string;
  path: string;
}

export async function uploadFile(
  bucket: string,
  file: Express.Multer.File,
  folder = ""
): Promise<UploadResult> {
  const extension = file.originalname.split(".").pop();

const filename =
  `${folder ? folder + "/" : ""}${Date.now()}-${Math.random()
    .toString(36)
    .substring(2)}.${extension}`;

  const { error } = await supabase.storage
    .from(bucket)
    .upload(filename, file.buffer, {
      contentType: file.mimetype,
      upsert: false,
    });

  if (error) {
    throw new Error(error.message);
  }

  const { data } = supabase.storage
    .from(bucket)
    .getPublicUrl(filename);

  return {
    publicUrl: data.publicUrl,
    path: filename,
  };
}