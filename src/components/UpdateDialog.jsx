import { useEffect, useRef, useState } from "react";

export default function UpdateDialog({ todo, onClose, onSave }) {
  const [value, setValue] = useState(todo.name);
  const [error, setError] = useState("");
  const ref = useRef();

  useEffect(() => ref.current.focus(), []);

  const handleSave = () => {
    if (!value.trim()) {
      setError("Todo name is required");
      return;
    }
    if (value === todo.name) {
      onClose();
      return;
    }
    onSave(value);
  };

  return (
    <div className="overlay">
      <div className="dialog">
        <input
          ref={ref}
          value={value}
          onChange={e => {
            setValue(e.target.value);
            setError("");
          }}
        />
        {error && <p>{error}</p>}
        <button onClick={handleSave}>Save</button>
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}
