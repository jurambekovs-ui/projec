import { useState } from "react";
import { TodoForm, TodoList } from "./modules";

  const App = () => {
  //  const inputRef = useRef(); 
  


// Props drilling buvoti beta-dasturni sudrab yurishi
  return (
    <div className="min-h-screen flex flex-col items-center pt-50 bg-linear-to-br from-slate-100 to-slate-200">
      <TodoForm />
      <TodoList />
    </div>
  );
};

export default App;


//Context -> children nime
// Todos LocalStorage saqlab kelamz
//useEffect hook
//react-router-don VS mini kutubhonasi bor




//project boshlaymiz -> chiroyli desing, api
//crm-> teachers,students,rooms, stacks,




//Browser storage utib beramn dedi

