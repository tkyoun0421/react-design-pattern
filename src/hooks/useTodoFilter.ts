import { useMemo, useState } from "react";
import type { Todo, Filter } from "../models";

export type UseTodoFilterResult = {
  filter: Filter;
  setFilter: (next: Filter) => void;
  filteredTodos: Todo[];
};

export function useTodoFilter(todos: Todo[], initial: Filter = "all"): UseTodoFilterResult {
  const [filter, setFilter] = useState<Filter>(initial);

  const filteredTodos = useMemo(() => {
    switch (filter) {
      case "active":
        return todos.filter((t) => !t.completed);
      case "completed":
        return todos.filter((t) => t.completed);
      default:
        return todos;
    }
  }, [todos, filter]);

  return { filter, setFilter, filteredTodos };
}
