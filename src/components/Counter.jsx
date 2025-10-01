import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  decrement,
  increment,
  incrementByAmount,
} from "../Redux/features/counter/counterSlice";

export const Counter = () => {
  const count = useSelector((state) => state.counter.value);

  const dispatch = useDispatch();
  const handleIncrement = () => {
    dispatch(increment());
  };
  const handleDecrement = () => {
    dispatch(decrement());
  };
  const handleIncrementBy5 = (num) => {
    dispatch(incrementByAmount(num));
  };
  return (
    <div className="flex flex-col justify-center items-center min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Redux Counter</h1>
      <div className="flex items-center gap-4">
        <button
          onClick={handleIncrement}
          className="bg-green-500 hover:bg-green-700 text-white text-2xl font-semibold px-6 py-2 rounded-lg"
        >
          +
        </button>
        <span>{count}</span>
        <button
          onClick={handleDecrement}
          className="bg-green-500 hover:bg-green-700 text-white text-2xl font-semibold px-6 py-2 rounded-lg"
        >
          -
        </button>
        <button
          onClick={() => handleIncrementBy5(5)}
          className="bg-green-500 hover:bg-green-700 text-white text-2xl font-semibold px-6 py-2 rounded-lg"
        >
          Incement by 5
        </button>
      </div>
    </div>
  );
};
