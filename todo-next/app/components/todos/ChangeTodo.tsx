import Form from "../Form";
import Button from "../Button";
import Input from "../Input";
import { todoProps } from "@/app/types";
import { FaCheck } from "react-icons/fa";
import * as actions from "../../actions";

const ChangeTodo = ({ todo }: { todo: todoProps }) => {
  return (
    <Form action={actions.changeStatus}>
      <Input name="inputId" value={todo.id.toString()} type="hidden"></Input>
      <Button
        text={<FaCheck />}
        type="submit"
        actionButton
        bgColor={todo.isCompleted ? "bg-green-400" : "bg-blue-500"}
      ></Button>
    </Form>
  );
};

export default ChangeTodo;
