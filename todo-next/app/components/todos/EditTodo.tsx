"use client";

import { useState } from "react";
import { MdEdit } from "react-icons/md";
import Button from "../Button";
import Form from "../Form";
import Input from "../Input";
import { todoProps } from "@/app/types";

import * as actions from "../../actions";

const EditTodo = ({ todo }: { todo: todoProps }) => {
  const [editTodoState, setEditTodoState] = useState(false);

  const handleEdit = () => {
    if (todo.isCompleted) {
      return;
    }
    setEditTodoState(!editTodoState);
  };

  const handleSubmit = () => {
    setEditTodoState(false);
  };
  return (
    <div className="flex gap-5 items-center">
      <Button onClick={handleEdit} text={<MdEdit />} actionButton />
      {editTodoState ? (
        <Form action={actions.editTodo} onSubmit={handleSubmit}>
          <Input
            name="inputId"
            value={todo.id.toString()}
            type="hidden"
          ></Input>
          <div className="flex justify-center">
            <Input
              placeholder="Edit Todo..."
              name="newTitle"
              type="text"
            ></Input>
            <Button type="submit" text="Save"></Button>
          </div>
        </Form>
      ) : null}
    </div>
  );
};

export default EditTodo;
