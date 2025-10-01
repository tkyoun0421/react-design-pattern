import TodoPresentation from "./TodoPresentation";
import { useTodo } from "../hooks/useTodo";
import { useTodoFilter } from "../hooks/useTodoFilter";
import { TodoProvider } from "../context/TodoProvider";

export default function TodoContainer() {
  const { text, setText, todos, addTodo, toggleTodo, deleteTodo } = useTodo();
  const { filter, setFilter, filteredTodos } = useTodoFilter(todos, "all");

  return (
    <TodoProvider value={{ text, setText, todos, addTodo, toggleTodo, deleteTodo, filter, setFilter, filteredTodos }}>
      <TodoPresentation />
    </TodoProvider>
  );
}
