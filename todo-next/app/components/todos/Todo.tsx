import type { todoProps } from "@/app/types";
import ChangeTodo from "./ChangeTodo";
import EditTodo from "./EditTodo";
import DeleteTodo from "./DeleteTodo";

const Todo = ({ todo }: { todo: todoProps }) => {
  return (
    <div className="w-10/12 mx-auto flex items-center justify-between bg-pink-400 py-4 px-20 rounded-2xl">
      <ChangeTodo todo={todo} />
      <span className="text-center font-bold uppercase grow text-white">
        {todo.title}
      </span>
      <div className="flex items-center mx-2">
        <EditTodo todo={todo} />
      </div>
      <div className="flex items-center">
        <DeleteTodo todo={todo} />
      </div>
    </div>
  );
};

export default Todo;
