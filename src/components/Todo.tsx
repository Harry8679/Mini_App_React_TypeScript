import { useState } from "react"

export default function Todo(){

const [todos,setTodos] = useState<string[]>([])
const [input,setInput] = useState("")

const addTodo = ()=>{

if(!input) return

setTodos([...todos,input])
setInput("")

}

const removeTodo = (index:number)=>{
    setTodos(todos.filter((_,i)=>i!==index))
}

return(
    <div>
        <h2 className="text-lg font-semibold text-center mb-4">Todo List</h2>
        <div className="flex gap-2 mb-4">
            <input value={input} onChange={(e)=>setInput(e.target.value)} placeholder="Add a task..."
                className="border p-2 rounded flex-1"/>
            <button onClick={addTodo} className="bg-indigo-500 text-white px-4 rounded">Add</button>
        </div>

        <ul className="space-y-2">
            {todos.map((todo,index)=>(
            <li key={index} className="flex justify-between bg-gray-100 p-2 rounded">
                <span>{todo}</span>
                <button onClick={()=>removeTodo(index)} className="text-red-500">✕</button>
            </li>
        ))}
        </ul>
    </div>
    )}