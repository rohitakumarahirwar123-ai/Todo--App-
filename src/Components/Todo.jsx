import { useState } from "react";
import { ACTION } from "./DayTodo";
import React from "react";

export default function Todo({ todo, dispatch }) {
  const [editing, setEditing] = useState(false);
  const [enterTodo, setEnterTodo] = useState("");

  function handleClick_Todo(e) {
    dispatch({
      type: ACTION.TODO_NAME_CHANGE,
      payload: { name: enterTodo, id: todo.id },
    });
    setEditing(false);
  }

  function handleClick_delete(e) {
    const Input = window.confirm(
      "Are you sure wanna delete the Todo , if Yes->ok else ->cancel ",
    );

    if (!Input) return;
    dispatch({ type: ACTION.TODO_DELETE, payload: { id: todo.id } });
  }

  return (
    <div className="flex items-center  p-3 gap-3 mb-2">
      <label className=" p-2  ">
        <input
          className="p-2 mx-2"
          type="checkbox"
          onChange={() =>
            dispatch({ type: ACTION.TOGGLE_TODO, payload: { id: todo.id } })
          }
          checked={todo.done === true || todo.done === "true"}
        ></input>
      </label>

      {editing ? (
        <label>
          <input
            className="px-1 py-1"
            type="text"
            placeholder="Enter the Todo"
            value={enterTodo}
            onChange={(e) => setEnterTodo(e.target.value)}
          ></input>
          <button
            className=" mx-2 px-3 py-1 rounded-md bg-green-300 text-white hover:bg-green-600 transition-colors"
            onClick={handleClick_Todo}
          >
            {" "}
            Save{" "}
          </button>{" "}
        </label>
      ) : (
        <div className="flex items-center flex-1">
          {" "}
          <div className="flex-1"> {todo.text}</div>
          <div className="flex gap-2">
            <button
              onClick={(e) => setEditing(true)}
              className="mx-4 py-1 px-4 bg-gray-300  hover:bg-blue-300 rounded  transition-colors "
            >
              {" "}
              Edit{" "}
            </button>
            <button
              onClick={handleClick_delete}
              className="mx-2 p-2 hover:bg-red-300 rounded transition-colors "
            >
              {" "}
              Delete
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
