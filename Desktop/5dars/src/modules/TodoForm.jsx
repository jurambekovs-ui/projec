import { useContext } from "react";
import { Context } from "../context/Context";

const TodoForm = () => {
    const {todos, setTodos} = useContext(Context);



    // Submit Create Todos
    function handleSubmit (evt) {
      evt.preventDefault();
      const data = {
        id: todos[todos.length - 1]?.id ? todos[todos.length - 1]?.id + 1 : 1,
        content: evt.target.todo.value,
        isCompleted: false
      }
      setTodos(last=> [...last , data]);
      evt.target.reset()
    };

  return (
    <form  autoComplete="off" onSubmit={handleSubmit} className="w-100">
        <div className="bg-white shadow-xl rounded-2xl p-6 space-y-6 border border-slate-100">
          
          <div className="flex justify-between gap-3">
            <input
              name="todo" type="text" placeholder="Enter todo..."
              // ref={inputRef}
              className="w-[75%] px-4 py-3 rounded-xl border border-slate-300  focus:outline-none focus:ring-2 focus:ring-blue-400" />
            <button
              type="submit"
              className="w-[25%] py-3 rounded-xl font-medium text-white  bg-blue-500 hover:bg-blue-600 transition"  >
              Add
            </button>
          </div>
          </div>
           </form>
  )
}

export default TodoForm