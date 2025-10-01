import type { ReactNode } from "react";
import { useTodoContext } from "../context/useTodoContext";
import TodoInput from "./TodoInput";
import FilterTabs from "./FilterTabs";
import TodoList from "./TodoList";
import TodoItem from "./TodoItem";
import EmptyState from "./EmptyState";
import type { Todo as ViewTodo } from "../models";

function Root({ children }: { children: ReactNode }) {
  return <>{children}</>;
}

function Input() {
  const { text, setText, addTodo } = useTodoContext();
  return <TodoInput text={text} onChange={setText} onAdd={addTodo} />;
}

function Tabs() {
  const { filter, setFilter } = useTodoContext();
  return <FilterTabs filter={filter} onChange={setFilter} />;
}

function List() {
  const { filteredTodos, toggleTodo, deleteTodo } = useTodoContext();
  return <TodoList todos={filteredTodos} onToggle={toggleTodo} onDelete={deleteTodo} />;
}

function Item({ todo }: { todo: ViewTodo }) {
  const { toggleTodo, deleteTodo } = useTodoContext();
  return <TodoItem todo={todo} onToggle={toggleTodo} onDelete={deleteTodo} />;
}

const Todo = Object.assign(Root, {
  Input,
  Tabs,
  List,
  Item,
  Empty: EmptyState,
});

export default Todo;
