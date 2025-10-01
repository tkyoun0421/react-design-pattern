import { createContext } from "react";
import type { Todo, Filter } from "../models";

export type TodoContextValue = {
  text: string;
  setText: (value: string) => void;
  todos: Todo[];
  addTodo: () => void;
  toggleTodo: (id: number) => void;
  deleteTodo: (id: number) => void;
  filter: Filter;
  setFilter: (next: Filter) => void;
  filteredTodos: Todo[];
};

export const TodoContext = createContext<TodoContextValue | null>(null);
