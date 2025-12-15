"use client";
import "./bootstrap.min.css";
import "./App.css";
import Logo from "./composants/Logo";
import Form from "./composants/Form";
import PackingList from "./composants/PackingList";
import Stats from "./composants/Stats";
import { useState } from "react";
export default function Home() {
  const [items, setItems] = useState([]);

  function handleAddItems(item) {
    setItems((list) => [...list, item]);
  }
  function onUpdateDelete(Array) {
    setItems(Array);
  }
  function VideAll() {
    setItems([]);
  }
  function UpdatePacked(id) {
    setItems((list) =>
      list.map((item) =>
        item.id === id ? { ...item, packed: !item.packed } : item
      )
    );
  }

  return (
    <main className="min-vh-100 d-flex flex-column bg-light">
      <div className="container py-5">
        <div className="card shadow-lg border-0">
          <div className="card-body">
            <Logo />
            <Form onAddItems={handleAddItems} />
            <PackingList
              items={items}
              onUpdateArray={onUpdateDelete}
              onVide={VideAll}
              onChangePacked={UpdatePacked}
            />
          </div>
        </div>
      </div>

      <footer className="mt-auto">
        <Stats Items={items} />
      </footer>
    </main>
  );
}

