import { todoProps } from "@/app/types";
import Button from "../Button";
import Form from "../Form";
import Input from "../Input";
import { FaTrash } from "react-icons/fa";

import * as actions from "../../actions";

const DeleteTodo = ({ todo }: { todo: todoProps }) => {
  return (
    <Form action={actions.deleteTodo}>
      <Input type="hidden" name="inputId" value={todo.id.toString()}></Input>
      <Button
        actionButton
        type="submit"
        bgColor="bg-red-400"
        text={<FaTrash />}
      ></Button>
    </Form>
  );
};

export default DeleteTodo;
