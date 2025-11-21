import React, { useState, useRef, useEffect } from "react";
import "../index.css";
import todo_icon from "../assets/todo_icon.png";
import TodoItems from "./TodoItems";

const Todo = () => {
  const inputRef = useRef();
  const [todoList, setTodoList] = useState(
    localStorage.getItem("todoList")
      ? JSON.parse(localStorage.getItem("todoList"))
      : []
  );

  const add = () => {
    const inputText = inputRef.current.value.trim();

    if (!inputText) return;

    const newTodo = {
      id: Date.now(),
      text: inputText,
      isCompleted: false,
    };
    setTodoList((prev) => [...prev, newTodo]);
    inputRef.current.value = "";
  };

  const deleteTodo = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this todo?"
    );
    if (!confirmed) return;
    setTodoList((prevTodos) => {
      return prevTodos.filter((todo) => todo.id !== id);
    });
  };

  const toggleComplete = (id) => {
    setTodoList((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo
      )
    );
  };

  useEffect(() => {
    localStorage.setItem("todoList", JSON.stringify(todoList));
  }, [todoList]);

  return (
    <div className="bg-white place-self-center w-11/12 max-w-md flex flex-col p-5 min-h-[650px] rounded-2xl drop-shadow-lg">
      <div className="flex items-center mt-2 gap-2">
        {/* title */}
        <img src={todo_icon} alt="todo_icon" className="w-8" />
        <h1 className="text-2xl font-bold text-amber-600 ">Todo List</h1>
      </div>

      {/* input */}
      <div className="flex items-center my-7 bg-amber-100 rounded-full shadow-sm">
        <input
          ref={inputRef}
          type="text"
          placeholder="Input Your Todo"
          className="bg-amber-100 border-0 outline-none flex-1 h-14 pl-6 pr-6 placeholder:text-amber-600 rounded-full font-semibold focus:text-amber-600"
        />
        <button
          onClick={add}
          className="border-none rounded-full bg-amber-600 h-14 text-white text-lg font-bold w-25 hover:bg-amber-700 transition-colors cursor-pointer">
          Add +
        </button>
      </div>

      {/* todo list */}
      <div>
        {todoList.map((item, index) => {
          return (
            <TodoItems
              key={index}
              id={item.id}
              text={item.text}
              isCompleted={item.isCompleted}
              deleteTodo={deleteTodo}
              toggleComplete={toggleComplete}
            />
          );
        })}
      </div>
    </div>
  );
};

export default Todo;
