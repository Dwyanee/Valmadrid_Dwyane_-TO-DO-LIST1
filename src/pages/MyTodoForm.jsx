import styles from './design.module.css'
 

 function MyTodoForm(props) {
  const {
    handleChangeInput,
    currentInput,
    selectedTodo,
    handleUpdateTodos,
    handleAddTodo,
    handleResetTodo,
  } = props;

  return (
    <div className={styles.containerForm}>
      <input className={styles.inputbar}  placeholder='Add Task' onChange={handleChangeInput} value={currentInput} />
      <button
        className={styles.primary}
        onClick={() => {
          selectedTodo ? handleUpdateTodos() : handleAddTodo();
        }}
      >
        {selectedTodo ? "Update" : "Add"}
      </button>
      <button className={styles.reset} onClick={handleResetTodo}>Reset</button>
    </div>
  );
}
export default MyTodoForm
