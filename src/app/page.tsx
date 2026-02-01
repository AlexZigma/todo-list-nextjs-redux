"use client";

import { useEffect } from "react";

import TodoHeader from "@/components/pages/HomePage/TodoHeader/TodoHeader";
import TodoList from "@/components/pages/HomePage/TodoList/TodoList";
import ToolBar from "@/components/pages/HomePage/ToolBar/ToolBar";
import { TODOS_STORAGE_KEY } from "@/lib/consts/localStorage";
import { initializeTodos } from "@/lib/features/todos/todosSlice";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";

export default function Home() {
  const dispatch = useAppDispatch();
  const todos = useAppSelector((state) => state.todo.todos);

  useEffect(() => {
    console.log("todos loaded");
    const storageTodos = localStorage.getItem(TODOS_STORAGE_KEY);
    if (!storageTodos) return;

    try {
      const todoParsed = JSON.parse(storageTodos);
      dispatch(initializeTodos(todoParsed));
    } catch {
      console.error("error while parse localStorage");
    }
  }, [dispatch]);

  return (
    <main className="container">
      <TodoHeader />
      {todos.length > 0 && (
        <>
          <ToolBar />
          <TodoList />
        </>
      )}
    </main>
  );
}
