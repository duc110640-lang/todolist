export default function DeleteDialog({ onCancel, onDelete }) {
  return (
    <div className="overlay">
      <div className="dialog">
        <p>Are you sure?</p>
        <button onClick={onDelete}>Delete</button>
        <button onClick={onCancel}>Cancel</button>
      </div>
    </div>
  );
}
