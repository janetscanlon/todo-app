import type { todoProps } from "@/app/types";
import ChangeTodo from "./ChangeTodo";
import EditTodo from "./EditTodo";

const Todo = ({ todo }: { todo: todoProps }) => {
  return (
    <div className="w-10/12 mx-auto flex items-center justify-between bg-pink-400 py-4 px-20 rounded-2xl">
      {/* change todo */}
      <ChangeTodo todo={todo} />
      <span className="text-center font-bold uppercase grow text-white">
        {todo.title}
      </span>
      <div className="flex items-center mx-2">
        <EditTodo todo={todo} />
      </div>
      <div className="flex items-center">{/* delete todo */}</div>
    </div>
  );
};

export default Todo;
