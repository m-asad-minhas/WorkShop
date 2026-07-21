"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function addProduct(formData: FormData) {
  const name = formData.get("name") as string;
  const description = formData.get("description") as string;
  const price = parseFloat(formData.get("price") as string);
  const imageUrl = formData.get("imageUrl") as string || "/placeholder-product.jpg";

  await prisma.product.create({
    data: {
      name,
      description,
      price,
      imageUrl,
    }
  });

  revalidatePath("/admin/products");
}

export async function deleteProduct(id: string) {
  await prisma.product.delete({
    where: { id }
  });
  
  revalidatePath("/admin/products");
}

export async function updateTheme(formData: FormData) {
  const theme = formData.get("theme") as string;
  const buttonColorPrimary = formData.get("buttonColorPrimary") as string;
  const buttonColorHover = formData.get("buttonColorHover") as string;

  // We only keep one ThemeSettings record, so we find the first or create it
  let settings = await prisma.themeSettings.findFirst();
  
  if (settings) {
    await prisma.themeSettings.update({
      where: { id: settings.id },
      data: { theme, buttonColorPrimary, buttonColorHover }
    });
  } else {
    await prisma.themeSettings.create({
      data: { theme, buttonColorPrimary, buttonColorHover }
    });
  }

  revalidatePath("/", "layout");
}
