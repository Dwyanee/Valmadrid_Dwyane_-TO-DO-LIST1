import { useState } from "react";
import MyTodoForm from "./MyTodoForm";
import MyTodoList from "./MyTodoList";
import MyTodoTitle from "./MyTodoTitle";
import style from './design.module.css'

export default function MyTodoPage() {
  const [todos, setTodos] = useState(["Activity"]);
  const [currentInput, setCurrentInput] = useState("");
  const [selectedTodo, setSelectedTodo] = useState("");

  const handleChangeInput = (e) => {
    setCurrentInput(e.target.value);
  };
  const handleUpdateTodos = () => {
    const updatedTodos = todos.map((todo) => {
      if (todo == selectedTodo) return currentInput;
      return todo;
    });
    setTodos(updatedTodos);
    setSelectedTodo("");
    setCurrentInput("");
  };

  const handleAddTodo = () => {
    setTodos([...todos, currentInput]);
    setCurrentInput("");
  };
  const handleResetTodo = () => {
    setTodos([]);
  };
  const handleSelectedUpdate = (myTodo) => {
    setCurrentInput(myTodo);
    setSelectedTodo(myTodo);
  };
  const handleDelete = (myTodo) => {
    const filteredTodo = todos.filter((todo) => todo !== myTodo);
    setTodos(filteredTodo);
  };
  return (
    <div className={style.containerPage}>
      <MyTodoTitle />
      <MyTodoForm
        handleChangeInput={handleChangeInput}
        currentInput={currentInput}
        selectedTodo={selectedTodo}
        handleUpdateTodos={handleUpdateTodos}
        handleAddTodo={handleAddTodo}
        handleResetTodo={handleResetTodo}
      />
      <MyTodoList
        todos={todos}
        handleDelete={handleDelete}
        handleSelectedUpdate={handleSelectedUpdate}
      />
     
    </div>
  );
}
