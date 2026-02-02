import { useEffect, useRef, useState } from "react";

export default function CreateDialog({ onClose, onCreate }) {
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const ref = useRef();

  useEffect(() => {
    ref.current.focus();
  }, []);

  const handleCreate = () => {
    if (!value.trim()) {
      setError("Todo name is required");
      return;
    }
    onCreate(value);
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
        <button onClick={handleCreate}>Create</button>
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}
