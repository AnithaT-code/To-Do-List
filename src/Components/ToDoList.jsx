import ToDoItem from "./ToDoItem";
import { useState, useRef } from "react";

const ToDoList = () => {
  const [todolist, settodoList] = useState([]);
  const inputRef = useRef();

  const addTask = () => {
    const inputText = inputRef.current.value.trim();
    if (inputText === "") {
      return null;
    }
    const newTodo = {
      id: Date.now(),
      task: inputText,
      isComplete: false,
    };
    settodoList((prev) => [...prev, newTodo]);
    inputRef.current.value = "";
  };

  const completeTask = (id) => {
    settodoList((prev) => {
      return prev.map((todo) => {
        if (id == todo.id) {
          return { ...todo, isComplete: !todo.isComplete };
        }
        return todo;
      });
    });
  };

  const deleteTask = (id) => {
    settodoList((prev) => {
      return prev.filter((todo) => todo.id !== id);
    });
  };

  return (
    <>
      <div className="input-container">
        <input ref={inputRef} type="text" placeholder="Enter the task name" />
        <button className="add-button" onClick={addTask}>
          Add
        </button>
        <hr />
      </div>
      <div>
        {todolist.map((todo, index) => {
          return (
            <ToDoItem
              task={todo.task}
              key={index}
              isComplete={todo.isComplete}
              id={todo.id}
              completeTask={completeTask}
              deleteTask={deleteTask}
            />
          );
        })}
      </div>
    </>
  );
};

export default ToDoList;
