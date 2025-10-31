import { RiDeleteBin6Line } from "react-icons/ri";
import { FaPen } from "react-icons/fa";
import React, { useState } from "react";
import "./App.css";

interface Todo {
  id: number;
  text: string;
  completed: boolean;}

const App: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [input, setInput] = useState<string>("");

  const addTodo = () => {
    if (!input.trim()) return;
      const newTodo: Todo = {
      id: Date.now(),
      text: input,
      completed: false }

    setTodos([...todos, newTodo]);
    setInput("");};

  const toggleTodo = (id: number) => {
       setTodos( todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo ));};
  const deleteTodo = (id: number) => {
       setTodos(todos.filter((todo) => todo.id !== id));};

  return (
    <div className="min-h-screen flex flex-col items-center bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6"> To-Do List</h1>
      <div className="flex gap-2 mb-4">
        <input type="text"value={input}onChange={(e) => setInput(e.target.value)}placeholder="Yangi vazifa..."className="border border-gray-300 rounded px-3 py-2 w-64"/>
        <button onClick={addTodo}className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 flex items-center gap-1">
          <FaPen /> Add
        </button>
      </div>
      <ul className="w-80 space-y-2">
        {todos.map((todo) => (
          <li key={todo.id}className="flex justify-between items-center bg-white shadow p-3 rounded">
            <div className="flex items-center gap-2 cursor-pointer">
  <input type="checkbox"checked={todo.completed}onChange={() => toggleTodo(todo.id)}className="w-4 h-4 accent-blue-500 cursor-pointer"/>
          <span>
            {todo.text}
         </span>
     </div>
            <button onClick={() => deleteTodo(todo.id)}className="text-red-500 hover:text-red-700 flex items-center gap-1">
              <RiDeleteBin6Line size={18} />Delete
              </button>
          </li>))}
      </ul>
    </div>
  );
};

export default App;

