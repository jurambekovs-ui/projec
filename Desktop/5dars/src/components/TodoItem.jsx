import { Pencil, Trash2 } from "lucide-react";
import { useContext } from "react";
import {Context} from "../context/Context";


const TodoItem = ({ item, index }) => {
    const {todos, setTodos} = useContext(Context);


     // Edit Todos
    function handleEdit (index) {
      const newValue = prompt(`${todos[index].content} o'zgartirmokchimisz`);
      todos[index].content = newValue;
      setTodos(last => [...last]);
    }

    // status change
     function handleStatusChange (evt, index) {
      todos[index].isCompleted = evt.target.checked;
      setTodos(last => [...last]);
     }

    // Delete Todos
    function handleDelete (index) {
      const confirmDel = confirm("Rostdan ham o'chirmoqchimisz ?");
      if (confirmDel) {
        todos.splice(index, 1);
        setTodos(last => [...last]);
      }
    }

  return (
    <li className="flex items-center justify-between bg-slate-50    px-4 py-3 rounded-xl hover:shadow-md transition">
                  {/* Left */}
                  <div className="flex items-center gap-3">
                    <input onChange={(evt) => handleStatusChange(evt, index)} checked={item.isCompleted} type="checkbox"  className="w-5 h-5 text-blue-500 rounded" />
                    <span className="text-slate-700 font-medium"> {item.content}</span>
                  </div>   
                  {/* Right */}
                  <div className="flex items-center gap-4">
                     <button onClick={()=> handleEdit(index)} className="w-5 h-5 text-yellow-500 cursor-pointer hover:scale-110 transition">
                    <Pencil size={18} />
                    </button>
                    <button onClick={()=> handleDelete(index)} className="w-5 h-5 text-red-500 cursor-pointer hover:scale-110 transition" >
                    <Trash2 size={18} />
                 </button> 
                 </div>
    
                </li>
  )
}

export default TodoItem