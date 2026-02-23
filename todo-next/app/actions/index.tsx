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

export async function changeStatus(formData: FormData) {
  const id = Number(formData.get("inputId"));
  const todo = await prisma.todo.findUnique({
    where: {
      id,
    },
  });

  const updateStatus = !todo?.isCompleted;

  await prisma.todo.update({
    where: {
      id,
    },
    data: {
      isCompleted: updateStatus,
    },
  });
  revalidatePath("/");
}

export async function editTodo(formData: FormData) {
  const id = Number(formData.get("inputId"));
  const newTitle = formData.get("newTitle") as string;

  await prisma.todo.update({
    where: {
      id,
    },
    data: {
      title: newTitle,
    },
  });

  revalidatePath("/");
}

export async function deleteTodo(formData: FormData) {
  const id = Number(formData.get("inputId"));

  await prisma.todo.delete({
    where: {
      id,
    },
  });

  revalidatePath("/");
}
