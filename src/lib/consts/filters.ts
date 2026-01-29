export type TodoFilter = "all" | "active" | "completed";
export type TodoFilterOption = {
  id: TodoFilter;
  label: string;
};

export const filters: TodoFilterOption[] = [
  { id: "all", label: "All" },
  { id: "active", label: "Active" },
  { id: "completed", label: "Completed" },
];
