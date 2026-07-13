import "./App.css";
import { fetchTodos } from "./api/todosApi";
import TodoCard from "./components/TodoCard";
import { addTodo } from "./api/todosApi";
import AddTodo from "./components/AddTodo";
import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { deleteTodo } from "./api/todosApi";
import { updateTodo } from "./api/todosApi";
function App() {
  const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60,
      refetchOnWindowFocus: false,
      retry: 2,
    },
  },
});
  const {
    data,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["todos"],
    queryFn: fetchTodos,
    staleTime: 1000 * 60,
  });
const addMutation = useMutation({
  mutationFn: addTodo,

  onSuccess: () => {
    queryClient.invalidateQueries({
      queryKey: ["todos"],
    });

    alert("Todo added successfully!");
  },

  onError: (error) => {
    alert(error.message);
  },
});
const deleteMutation = useMutation({
  mutationFn: deleteTodo,

  onSuccess: () => {
    queryClient.invalidateQueries({
      queryKey: ["todos"],
    });
  },
});
const updateMutation = useMutation({
  mutationFn: updateTodo,

  onSuccess: () => {
    queryClient.invalidateQueries({
      queryKey: ["todos"],
    });
  },
});
  if (isLoading) {
  return (
    <div className="loading">
      <h2>Loading todos...</h2>
    </div>
  );
}
  if (error) {
   return (
  <div className="error">
    <h2>Something went wrong!</h2>
    <p>{error.message}</p>
  </div>
);
  }

 return (
  <div className="container">
    <h1>Todo Manager</h1>

    <AddTodo
      onAddTodo={mutate}
      isPending={isPending}
    />

    <div className="todo-list">
      {data.map((todo) => (
        <TodoCard
          key={todo.id}
          todo={todo}
          onDelete={deleteMutation.mutate}
          onToggle={updateMutation.mutate}
          isDeleting={deleteMutation.isPending}
          isUpdating={updateMutation.isPending}
        />
      ))}
    </div>
  </div>
);
}

