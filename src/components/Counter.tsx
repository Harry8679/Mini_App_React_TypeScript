import { useState } from "react"

export default function Counter(){

const [count,setCount] = useState(0)

return(
    <div>
        <h2 className="text-lg font-semibold text-center">Counter</h2>
        <p className="text-4xl text-center my-4">{count}</p>

        <div className="flex justify-center gap-3">
            <button onClick={()=>setCount(count-1)} className="bg-red-500 text-white px-4 py-2 rounded">-</button>
            <button onClick={()=>setCount(0)} className="bg-gray-500 text-white px-4 py-2 rounded">🏁</button>
            <button onClick={()=>setCount(count+1)} className="bg-green-500 text-white px-4 py-2 rounded">+</button>
        </div>
    </div>
)

}