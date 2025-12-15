"use client";
import { useState } from "react";
function Item({ item, ondelete, onChangePacked }) {
  const [check, setCheck] = useState(false);

  console.log("check : ", check);

  return (
    <li className="list-group-item d-flex align-items-center justify-content-between">
      <div className="form-check">
        <input
          className="form-check-input me-2"
          type="checkbox"
          checked={check}
          onChange={() => onChangePacked(item.id)}
          id={item.id}
        />
        <label
          className={ item.packed ? "form-check-label text-decoration-line-through text-muted" : "form-check-label" }
          id={item.id}
        >
          {item.quantity} {item.description}
        </label>
      </div>
      
       <button
        type="button"
        className="btn btn-sm btn-outline-danger"
        onClick={() => ondelete(item.id)}
      >
        ✕
      </button>
    </li>
  );
}
export default Item;
