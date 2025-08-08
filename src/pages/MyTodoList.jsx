 import styles from './design.module.css'
 
 function MyTodoList(props) {
  const { todos, handleDelete, handleSelectedUpdate } = props;

  return (
    <div>
      {todos.map((todo) => (
        <div className={styles.containerList}>
          {todo}
          <button  className={styles.delete} onClick={() => handleDelete(todo)}>
           Delete
          </button>
          <button
            className={styles.update}
            onClick={() => handleSelectedUpdate(todo)}
          >
            Update
          </button>
        </div>
      ))}
    </div>
  );
}

export default MyTodoList