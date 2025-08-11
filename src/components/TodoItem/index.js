import './index.css'

const TodoItem = props => {
  const {todoname, deleteTodo} = props
  const {id, title} = todoname
  const ondelete = () => {
    deleteTodo(id)
  }
  return (
    <li className="listitem">
      <p>{title}</p>
      <button onClick={ondelete} className="button" type="button">
        Delete
      </button>
    </li>
  )
}

export default TodoItem
