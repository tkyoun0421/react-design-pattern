import Todo from "./Todo";
import { useTodoContext } from "../context/useTodoContext";

export default function TodoPresentation() {
  const { filteredTodos } = useTodoContext();
  return (
    <div className="min-h-screen w-full bg-gray-50 text-gray-900">
      <div className="max-w-lg mx-auto p-6 sm:p-8">
        <div className="bg-white rounded-2xl shadow-sm ring-1 ring-gray-200 p-6 sm:p-8">
          <h1 className="text-2xl font-semibold tracking-tight">Todo</h1>

          <Todo.Input />

          <Todo.Tabs />

          {filteredTodos.length === 0 ? <Todo.Empty /> : <Todo.List />}
        </div>
      </div>
    </div>
  );
}
