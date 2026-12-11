"use server";

import { createClient } from "@/lib/supabase/server";

export type CreateAccountState = {
  status: "idle" | "success" | "error";
  message?: string;
};

export async function createAccount(
  prevState: CreateAccountState,
  formData: FormData,
): Promise<CreateAccountState> {
  const fullname = formData.get("fullname");
  const password = formData.get("password");
  const email = formData.get("email");
  const file = formData.get("attachment") as File;
  let attachment;

  console.log(fullname, password, email, file);

  const supabase = await createClient();

  if (file && file.size > 0) {
    attachment = file.name;
    console.log(`file name ==== ${attachment}`);

    const { error: uploadError } = await supabase.storage
      .from("attachments")
      .upload(attachment, file);

    if (uploadError) {
      console.error(`[upload][error]== ${uploadError.message}`);
      return { status: "error", message: "Uploaded Fail" };
    }
  }

  const resultUrl = attachment
    ? supabase.storage.from("attachments").getPublicUrl(attachment)
    : null;

  const { error } = await supabase.from("Users").insert([
    {
      fullname,
      password,
      email,
      attachment: attachment ? resultUrl?.data.publicUrl : null,
    },
  ]);

  if (error) {
    console.error(`[insert][error]== ${error.message}`);
    return { status: "error", message: "Inserted Fail" };
  }

  console.log("created account successfully");
  return { status: "success", message: "Success" };
}
