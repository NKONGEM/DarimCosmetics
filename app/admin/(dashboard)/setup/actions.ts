"use server";

import { requireAdmin } from "@/lib/admin";
import { loadStarterCatalogue } from "@/lib/data";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function runStarterSetup() {
  await requireAdmin();
  const added = await loadStarterCatalogue();
  revalidatePath("/", "layout");
  redirect(`/admin/setup?done=${added}`);
}
