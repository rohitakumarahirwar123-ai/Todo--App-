import React from "react";
import { useState, useReducer } from "react";
import Todo from "./Todo";

let nextId = 3;
const initialTasks = [
  { id: 0, text: "1-Hour Exercise", done: false },
  { id: 1, text: "Visit the temple", done: false },
  { id: 2, text: "Make Daily-TimeTable for study web-dev", done: false },
];

export const ACTION = {
  TODO_NAME_CHANGE: "todo-name-change",
  TOGGLE_TODO: "toggle-todo",
  ADD_TODO: "add-todo",
  TODO_DELETE: "delete-todo",
};

export function reducer(todo, action) {
  switch (action.type) {
    case ACTION.TODO_NAME_CHANGE:
      return todo.map((t) => {
        if (t.id === action.payload.id) {
          return {
            ...t,
            text: action.payload.name,
          };
        }
        return t;
      });
    case ACTION.ADD_TODO:
      return [
        ...todo,
        {
          id: nextId++,
          text: action.payload.text,
          done: false,
        },
      ];
    case ACTION.TOGGLE_TODO:
      return todo.map((t) => {
        if (t.id === action.payload.id) {
          return { ...t, done: !t.done };
        }
        return t;
      });
    case ACTION.TODO_DELETE:
      return todo.filter((t) => t.id !== action.payload.id);

    default:
      return todo;
  }
}

export default function DayTodo() {
  const [todo, setTodo] = useState("");
  const [todos, dispatch] = useReducer(reducer, initialTasks);

  function handleClick(e) {
    dispatch({
      type: ACTION.ADD_TODO,
      payload: {
        text: todo,
      },
    });

    setTodo("");
  }
  return (
    <div className="gap-1.5 ">
      <hr className="my-8" />
      <form
        className="gap-1.5 m-4 flex justify-center items-center"
        onSubmit={(e) => e.preventDefault()}
      >
        <input
          onChange={(e) => setTodo(e.target.value)}
          value={todo}
          className="p-2 border-2 rounded border-amber-200 "
          placeholder="Add Task..."
        ></input>
        <button
          onClick={handleClick}
          className="p-2 hover:bg-blue-300 rounded bg-gray-400 mx-2"
          type="submit"
        >
          Add
        </button>
      </form>

      {todos.map((todos) => {
        return <Todo todo={todos} key={todos.id} dispatch={dispatch} />;
      })}
    </div>
  );
}
