const IMGBB_API_KEY = "555684715b881ddb42393ff76cee0cb9"; // Inserted from prompt

export async function uploadToImgBB(file: File | Blob): Promise<string> {
  const formData = new FormData();
  formData.append("image", file);
  
  const response = await fetch(`https://api.imgbb.com/1/upload?key=${IMGBB_API_KEY}`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error("Failed to upload image to ImgBB");
  }

  const data = await response.json();
  return data.data.url; // Returns the direct image URL
}
