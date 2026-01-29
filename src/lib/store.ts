import { configureStore } from "@reduxjs/toolkit";

import todoReduser from "@/lib/features/todos/todosSlice";

export const makeStore = () => {
  return configureStore({
    reducer: {
      todo: todoReduser,
    },
  });
};

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
