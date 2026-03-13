import Counter from "./components/Counter";
import Todo from "./components/Todo";

export default function App() {

  return (

    <div className="min-h-screen flex justify-center items-center bg-linear-to-br from-indigo-500 via-purple-500 to-pink-500">
      <div className="bg-white p-10 rounded-2xl shadow-2xl w-87.5 space-y-10">
        <h1 className="text-center text-2xl font-bold">
          Mini Apps
        </h1>
        <Counter />
        <Todo />
      </div>
    </div>
  )
}