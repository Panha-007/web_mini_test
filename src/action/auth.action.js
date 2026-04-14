"use server";

import { signIn, signOut } from "@/auth";
import { isRedirectError } from "next/dist/client/components/redirect-error";

export async function loginAction(data) {
  const { email, password } = data;
  try {
    await signIn("credentials", {
      email: email,
      password: password,
      redirect: false,
    });
    return { success: true };
  } catch (err) {
    if (isRedirectError(err)) {
      return { success: true };
    }
    return { error: "Invalid email or password." };
  }
}

export async function logOutAction() {
  await signOut();
}