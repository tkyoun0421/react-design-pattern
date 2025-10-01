import { type ReactNode } from "react";
import { TodoContext, type TodoContextValue } from "./TodoContext";

export function TodoProvider({ value, children }: { value: TodoContextValue; children: ReactNode }) {
  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
}
