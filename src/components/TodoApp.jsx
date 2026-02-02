import { useState, useMemo } from "react";
import TodoItem from "./TodoItem";
import CreateDialog from "./CreateDialog";
import UpdateDialog from "./UpdateDialog";
import DeleteDialog from "./DeleteDialog";

export default function TodoApp() {
  const [todos, setTodos] = useState([
    { id: 1, name: "Go to supermarket", done: false },
    { id: 2, name: "Do my homework", done: true },
  ]);

  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const [createOpen, setCreateOpen] = useState(false);
  const [updateTodo, setUpdateTodo] = useState(null);
  const [deleteTodo, setDeleteTodo] = useState(null);

  const filteredTodos = useMemo(() => {
    let list = todos;

    if (filter === "done") list = list.filter(t => t.done);
    if (filter === "progress") list = list.filter(t => !t.done);

    if (search.trim()) {
      list = list.filter(t =>
        t.name.toLowerCase().includes(search.toLowerCase())
      );
    }
    return list;
  }, [todos, filter, search]);

  const toggleTodo = id => {
    setTodos(todos =>
      todos.map(t =>
        t.id === id ? { ...t, done: !t.done } : t
      )
    );
  };

  return (
    <div className="container">
      <h2 className="title">TODO</h2>

      <div className="top">
        <input
          placeholder="Input search key"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <button onClick={() => setCreateOpen(true)}>Create</button>
      </div>

      <div className="filters">
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("done")}>Done</button>
        <button onClick={() => setFilter("progress")}>In-progress</button>
      </div>

      {filteredTodos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={() => toggleTodo(todo.id)}
          onUpdate={() => setUpdateTodo(todo)}
          onDelete={() => setDeleteTodo(todo)}
        />
      ))}

      {createOpen && (
        <CreateDialog
          onClose={() => setCreateOpen(false)}
          onCreate={name => {
            setTodos([...todos, { id: Date.now(), name, done: false }]);
            setCreateOpen(false);
          }}
        />
      )}

      {updateTodo && (
        <UpdateDialog
          todo={updateTodo}
          onClose={() => setUpdateTodo(null)}
          onSave={name => {
            setTodos(todos =>
              todos.map(t =>
                t.id === updateTodo.id ? { ...t, name } : t
              )
            );
            setUpdateTodo(null);
          }}
        />
      )}

      {deleteTodo && (
        <DeleteDialog
          onCancel={() => setDeleteTodo(null)}
          onDelete={() => {
            setTodos(todos => todos.filter(t => t.id !== deleteTodo.id));
            setDeleteTodo(null);
          }}
        />
      )}
    </div>
  );
}
