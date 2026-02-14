import {createContext, useState} from "react";

const Context = createContext()


const TodoContext = ({children}) => {
    const [todos, setTodos] = useState([]);
    //browser storage save qilish kere
    //children nimaligini bilish kerak
    //react-router-dom urganib kelsh kere

    return <Context.Provider value={{ todos, setTodos }}>{children}</Context.Provider>
}

export {Context, TodoContext} 