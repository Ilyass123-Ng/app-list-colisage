"use client";
import { useState } from "react";
function Form({onAddItems}) {
  const [Description, setDescription] = useState("");
  const [Quantity, setQuantity] = useState();
  function handleSubmit(e) {
    e.preventDefault();
    const NewItem = {
        description : Description,
        quantity : Quantity ,
        packed : false ,
        id : Date.now()
    }
    onAddItems(NewItem);
    setDescription('')
    setQuantity('')
  }
  const quantity = [];
  for (let i = 1; i <= 20; i++) {
    quantity.push(i);
  }

  return (
    <div className="mb-4">
      <form
        className="w-100 w-md-75 w-lg-50 mx-auto"
        onSubmit={handleSubmit}
      >
        <div className="row g-2 align-items-center">
          <div className="col-12 col-md-3">
            <select
              className="form-select form-select-sm rounded-pill"
              value={Quantity}
              onChange={e => setQuantity(e.target.value)}
            >
              <option value="">Choisir quantité</option>
              {quantity.map((elem, index) => (
                <option key={index} value={elem}>
                  {elem}
                </option>
              ))}
            </select>
          </div>

          <div className="col-12 col-md-6">
            <input
              className="form-control rounded-pill"
              placeholder="Description de l'item"
              value={Description}
              onChange={e => setDescription(e.target.value)}
            />
          </div>

          <div className="col-12 col-md-3 d-grid">
            <button
              className="btn btn-success rounded-pill fw-semibold"
              type="submit"
            >
              Ajouter
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
export default Form;
