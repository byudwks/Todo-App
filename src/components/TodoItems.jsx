import react from "react";
import tick from "../assets/tick.png";
import not_tick from "../assets/not_tick.png";
import delete_icon from "../assets/delete_icon.png";

function TodoItems({ text, id, isCompleted, deleteTodo, toggleComplete }) {
  return (
    <div className="flex items-center my-1 gap-2 bg-amber-100 rounded-full shadow-sm p-4">
      <div className="flex flex-1 items-center cursor-pointer">
        <img
          onClick={() => {
            toggleComplete(id);
          }}
          src={isCompleted ? tick : not_tick}
          alt="tick.png"
          className="w-5"
        />
        <p
          className={`text-amber-600 ml-3 text-1xl font-semibold 
            ${isCompleted ? "text-amber-600 line-through italic" : ""}`}>
          {text}
        </p>
        <img
          onClick={() => {
            deleteTodo(id);
          }}
          src={delete_icon}
          alt="delete_icon.png"
          className="w-4 cursor-pointer ml-auto"
        />
      </div>
    </div>
  );
}

export default TodoItems;
