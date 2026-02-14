import TodoItem from '../components/TodoItem';
import { useContext } from 'react';
import {Context} from "../context/Context";



const TodoList = () => {
    const {todos, setTodos} = useContext(Context);
  return (
    <ul className=" w-100  mt-3 space-y-3">
                {todos.map((item, index) => <TodoItem key={item.id} index={index}  item={item} todos={todos} setTodos={setTodos} />)}

              </ul>
  )
}

export default TodoList