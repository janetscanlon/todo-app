"use server";
//to use server action -> create server component

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

//all your actions live here, and use prisma to do the actions and interact w db

export async function createTodo(formData: FormData) {
  //grab data from input
  const input = formData.get("input") as string;
  if (!input.trim()) {
    return;
  }

  await prisma.todo.create({
    data: {
      title: input,
    },
  });

  revalidatePath("/");
}
