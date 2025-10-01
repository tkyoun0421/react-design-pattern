import type { Todo as ViewTodo } from "../models";

type TodoItemProps = {
  todo: ViewTodo;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
};

export default function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  return (
    <li className="flex items-center gap-3 rounded-xl border border-gray-200 p-3 hover:bg-gray-50">
      <label className="inline-flex items-center gap-2">
        <input type="checkbox" className="h-5 w-5" checked={todo.completed} onChange={() => onToggle(todo.id)} aria-label="완료" />
      </label>
      <span className={"flex-1 " + (todo.completed ? "line-through text-gray-400" : "text-gray-900")}>{todo.text}</span>
      <button onClick={() => onDelete(todo.id)} className="rounded-md border border-red-200 px-3 py-1.5 text-sm text-red-600 hover:bg-red-50">
        삭제
      </button>
    </li>
  );
}
