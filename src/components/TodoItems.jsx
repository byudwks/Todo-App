import react from "react";
import tick from "../assets/tick.png";
import not_tick from "../assets/not_tick.png";
import delete_icon from "../assets/delete_icon.png";

function TodoItems({ text }) {
  return (
    <div className="flex items-center my-1 gap-2 bg-amber-100 rounded-full shadow-sm p-4">
      <div className="flex flex-1 items-center cursor-pointer">
        <img src={tick} alt="tick.png" className="w-5" />
        <p className="text-amber-600 ml-3 text-1xl font-semibold">{text}</p>
        <img
          src={delete_icon}
          alt="delete_icon.png"
          className="w-4 cursor-pointer ml-auto"
        />
      </div>
    </div>
  );
}

export default TodoItems;
