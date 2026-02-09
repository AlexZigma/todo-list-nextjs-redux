"use client";

import { useEffect } from "react";

import TodoHeader from "@/components/pages/HomePage/TodoHeader/TodoHeader";
import TodoList from "@/components/pages/HomePage/TodoList/TodoList";
import ToolBar from "@/components/pages/HomePage/ToolBar/ToolBar";
import { initializeTodos } from "@/lib/features/todos/todosSlice";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { selectHasTodos } from "@/lib/selectors";
import { loadTodosFromLocalStorage } from "@/lib/utils";

export default function Home() {
  const dispatch = useAppDispatch();
  const hasTodos = useAppSelector(selectHasTodos);
  useEffect(() => {
    const loadedTodos = loadTodosFromLocalStorage();
    dispatch(initializeTodos(loadedTodos));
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
