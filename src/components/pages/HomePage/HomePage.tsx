"use client";

import { useMemo } from "react";

import { filters } from "@/lib/consts/filters";
import { useAppSelector } from "@/lib/hooks";
import { filterTodos } from "@/lib/utils";

import TodoHeader from "./TodoHeader/TodoHeader";
import TodoList from "./TodoList/TodoList";
import ToolBar from "./ToolBar/ToolBar";

export default function HomePage() {
  const todos = useAppSelector((state) => state.todo.todos);
  const filter = useAppSelector((state) => state.todo.filter);

  const filteredTodos = useMemo(
    () => filterTodos(todos, filter),
    [todos, filter],
  );

  // const todoCount = todos.filter((todo) => !todo.checked).length;
  // const todoCompletedCount = todos.length - todoCount;
  return (
    <>
      <TodoHeader />
      {todos.length !== 0 && (
        <>
          <ToolBar todoCount={1} showClearButton={2 > 0} filters={filters} />
          <TodoList todos={filteredTodos} />
        </>
      )}
    </>
  );
}
