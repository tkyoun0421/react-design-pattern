import { useRef, useState } from "react";
import "./App.css";

type Todo = {
  id: number;
  text: string;
  completed: boolean;
};

type Filter = "all" | "active" | "completed";

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [text, setText] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const nextIdRef = useRef(1);

  const handleAdd = () => {
    const trimmed = text.trim();
    if (trimmed.length === 0) return;
    const newTodo: Todo = {
      id: nextIdRef.current++,
      text: trimmed,
      completed: false,
    };
    setTodos((prev) => [...prev, newTodo]);
    setText("");
  };

  const handleToggle = (id: number) => {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  const handleDelete = (id: number) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="max-w-md mx-auto p-4">
      <h1 className="text-2xl font-semibold">Todo</h1>

      <div className="flex items-center gap-2">
        <label htmlFor="todo-input">할 일</label>
        <input id="todo-input" type="text" value={text} onChange={(e) => setText(e.target.value)} className="border rounded px-2 py-1 flex-1" />
        <button onClick={handleAdd} className="px-3 py-1 rounded bg-blue-600 text-white">
          추가
        </button>
      </div>

      <div className="flex gap-2 mt-3">
        <button onClick={() => setFilter("all")} className="px-2 py-1 border rounded">
          전체
        </button>
        <button onClick={() => setFilter("active")} className="px-2 py-1 border rounded">
          진행중
        </button>
        <button onClick={() => setFilter("completed")} className="px-2 py-1 border rounded">
          완료
        </button>
      </div>

      {(() => {
        let effectiveFilter: Filter = filter;
        if (filter === "all") effectiveFilter = "all";
        if (filter === "active") effectiveFilter = "active";
        if (filter === "completed") effectiveFilter = "completed";

        const list = (() => {
          switch (effectiveFilter) {
            case "active":
              return todos.filter((t) => !t.completed);
            case "completed":
              return todos.filter((t) => t.completed);
            default:
              return todos;
          }
        })();

        return (
          <ul className="mt-3 pl-4 list-disc">
            {list.map((todo) => (
              <li key={todo.id}>
                <span className="mr-2">{todo.text}</span>
                <label className="mr-2">
                  완료
                  <input type="checkbox" checked={todo.completed} onChange={() => handleToggle(todo.id)} aria-label="완료" />
                </label>
                <button onClick={() => handleDelete(todo.id)} className="px-2 py-1 border rounded">
                  삭제
                </button>
              </li>
            ))}
          </ul>
        );
      })()}
    </div>
  );
}

export default App;
