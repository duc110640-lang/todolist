export default function TodoItem({ todo, onToggle, onUpdate, onDelete }) {
  return (
    <div className={`todo ${todo.done ? "done" : ""}`}>
      <span onClick={onToggle}>{todo.name}</span>
      <div>
        <button onClick={onDelete}>Delete</button>
        <button onClick={onUpdate}>Update</button>
      </div>
    </div>
  );
}
