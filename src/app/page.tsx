"use client";

import { useEffect } from "react";

import TodoHeader from "@/components/pages/HomePage/TodoHeader/TodoHeader";
import TodoList from "@/components/pages/HomePage/TodoList/TodoList";
import ToolBar from "@/components/pages/HomePage/ToolBar/ToolBar";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { loadTodosFromLocalStorage } from "@/lib/utils";

export default function Home() {
  const dispatch = useAppDispatch();
  const todos = useAppSelector((state) => state.todo.todos);

  useEffect(() => {
    loadTodosFromLocalStorage();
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
