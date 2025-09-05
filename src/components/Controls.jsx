import React, { useRef } from "react";
import { useDispatch } from "react-redux";

function Controls() {
  const dispatch = useDispatch();
  const inputElement = useRef();
  const handleIncrement = () => {
    dispatch({
      type: "INCREMENT",
    });
  };
  const handleDecrement = () => {
    dispatch({
      type: "DECREMENT",
    });
  };

  const handleAdd = () => {
    dispatch({
      type: "ADD",
      payload: {
        num: inputElement.current.value,
      },
    });
    inputElement.current.value = "";
  };

  const handleSub = () => {
    dispatch({
      type: "SUB",
      payload: {
        num: inputElement.current.value,
      },
    });
    inputElement.current.value = "";
  };
  const handelToggle=()=>{
    dispatch({
      type:"TOGGLE"
    })
  }
  return (
    <div className="flex justify-center flex-col gap-8 p-8 ">
      <div className="flex justify-center flex-row gap-8">
      <button
        className="border rounded-xl px-4 py-2 bg-green-400"
        onClick={handleIncrement}
      >
        Increment
      </button>
      <button
        className="border rounded-xl px-4 py-2 bg-red-500"
        onClick={handleDecrement}
      >
        Decrement
      </button>
      <button
        className="border rounded-xl px-4 py-2 bg-yellow-400"
        onClick={handelToggle}
      >
        Privacy
      </button>
      </div>
      <div className="flex justify-center gap-8">
        <input
          ref={inputElement}
          type="text"
          placeholder="Enter the number"
          className="border rounded-xl border-gray-400 p-2"
        />
        <button
          className="border px-3 py-1 rounded-xl bg-green-500"
          onClick={handleAdd}
        >
          Add
        </button>
        <button
          className="border px-3 py-1 rounded-xl bg-red-500"
          onClick={handleSub}
        >
          Subtract
        </button>
      </div>
    </div>
  );
}

export default Controls;
