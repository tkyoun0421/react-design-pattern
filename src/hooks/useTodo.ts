import { useEffect, useReducer, useRef, useState } from "react";
import type { Todo } from "../models";

export type UseTodoResult = {
  text: string;
  setText: (value: string) => void;
  todos: Todo[];
  addTodo: () => void;
  toggleTodo: (id: number) => void;
  deleteTodo: (id: number) => void;
};

type TodoState = {
  todos: Todo[];
};

type TodoAction =
  | { type: "add"; payload: { text: string; id: number } }
  | { type: "toggle"; payload: { id: number } }
  | { type: "delete"; payload: { id: number } }
  | { type: "restore"; payload: { todos: Todo[] } };

function todoReducer(state: TodoState, action: TodoAction): TodoState {
  switch (action.type) {
    case "restore":
      return { todos: action.payload.todos };
    case "add":
      return {
        todos: [...state.todos, { id: action.payload.id, text: action.payload.text, completed: false }],
      };
    case "toggle":
      return {
        todos: state.todos.map((t) => (t.id === action.payload.id ? { ...t, completed: !t.completed } : t)),
      };
    case "delete":
      return { todos: state.todos.filter((t) => t.id !== action.payload.id) };
    default:
      return state;
  }
}

export function useTodo(): UseTodoResult {
  const [state, dispatch] = useReducer(todoReducer, { todos: [] });
  const [text, setText] = useState("");

  const INITIAL_TODO_ID = 1;
  const nextIdRef = useRef(INITIAL_TODO_ID);

  const STORAGE_KEY = "todo_app_state";

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as { todos: Todo[]; nextId: number };
      if (Array.isArray(parsed.todos)) {
        dispatch({ type: "restore", payload: { todos: parsed.todos } });
      }
      if (typeof parsed.nextId === "number") {
        nextIdRef.current = parsed.nextId;
      }
    } catch (error) {
      console.error(error);
    }
  }, []);

  const addTodo = () => {
    const trimmed = text.trim();
    if (trimmed.length === 0) return;
    const newId = nextIdRef.current++;
    dispatch({ type: "add", payload: { text: trimmed, id: newId } });
    setText("");
  };

  const toggleTodo = (id: number) => {
    dispatch({ type: "toggle", payload: { id } });
  };

  const deleteTodo = (id: number) => {
    dispatch({ type: "delete", payload: { id } });
  };

  useEffect(() => {
    try {
      const payload = JSON.stringify({ todos: state.todos, nextId: nextIdRef.current });
      localStorage.setItem(STORAGE_KEY, payload);
    } catch (error) {
      console.error(error);
    }
  }, [state.todos]);

  return { text, setText, todos: state.todos, addTodo, toggleTodo, deleteTodo };
}
