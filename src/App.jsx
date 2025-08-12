import { useState, useEffect } from 'react'
import Navbar from './components/Navbar_1'
import { v4 as uuidv4 } from 'uuid';
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { FaRegSave } from "react-icons/fa";





function App(className = "") {
  const [todo, settodo] = useState("")
  const [todos, settodos] = useState([])
  const [showfinished, setshowfinised] = useState(true)

  const savetols = (newTodos) => {
    localStorage.setItem("todos", JSON.stringify(newTodos))
  }

  useEffect(() => {
    let todostring = localStorage.getItem("todos")
    if (todostring) {
      let todos = JSON.parse(todostring)
      settodos(todos)
    }
  }, [])

  const handleEdit = (e, id) => {
    let t = todos.filter(i => i.id === id)
    settodo(t[0].todo)
    let newtodos = todos.filter(item => item.id !== id)
    settodos(newtodos)
    savetols(newtodos)
  }

  const handleDelete = (e, id) => {
    let newtodos = todos.filter(item => item.id !== id)
    settodos(newtodos)
    savetols(newtodos)
  }

  const handleAdd = () => {
    const newTodos = [...todos, { id: uuidv4(), todo, isCompleted: false }]
    settodos(newTodos)
    settodo("")  // fixed from []
    console.log(newTodos)
    savetols(newTodos)
  }

  const handleChange = (e) => {
    settodo(e.target.value)
  }

  const handleToggle = (e) => {
    let id = e.target.name
    let index = todos.findIndex(item => item.id === id)
    let newtodos = [...todos]
    newtodos[index].isCompleted = !newtodos[index].isCompleted
    settodos(newtodos)
    savetols(newtodos)
  }

  const handlefinish = (e) => {
    setshowfinised(!showfinished)
  }

  return (
    <>
      <Navbar />

      <div className="bg-blue-300 middle mt-[80px]  p-[15px] rounded-[20px] flex flex-col gap-[15px] w-[80%] mx-auto">
        <div className='text-black text-2xl font-bold'>Add a todo</div>

        <div className='flex flex-col gap-[20px]'>
          <input
            onChange={handleChange}
            value={todo}
            className='border border-black  bg-white text-black w-full py-3 rounded-xl px-1'
            type="text"
          />

          <button
            onClick={handleAdd} disabled={todo.length <= 3}
            className='hover:cursor-pointer border mx-auto bg-purple-900 text-white hover:bg-purple-600 border-black p-[6px] rounded-xl w-[10%]'
          >
            Save
          </button>
        </div>

        <div className='text-black text-2xl font-bold'>Your Todos</div>
        <div className="flex gap-1">

          <input className='w-fit' onChange={handlefinish} type="checkbox" checked={showfinished} />Show finished
        </div>
        {todos.length === 0 && <div>No Todos to be displayed</div>}

        {todos.map((items, index) => {
          return (showfinished || !items.isCompleted) && <div
            key={index}
            className="todo flex flex-row justify-between gap-[10px] p-[4px] border border-black bg-red-300"
          >
            <input
              onChange={handleToggle}
              name={items.id}
              type="checkbox"
              checked={items.isCompleted}
            />

            <div className={`${items.isCompleted ? "line-through" : ""} break-words max-w-[500px]`}>
              {items.todo}
            </div>

            <div className="buttons flex gap-[10px] h-full">
              <button
                onClick={(e) => handleEdit(e, items.id)}
                className='hover:cursor-pointer border bg-purple-900 text-white hover:bg-purple-600 border-black p-[6px] rounded-xl w-[100%]'
              >
                <FaEdit />
              </button>
              <button
                onClick={(e) => handleDelete(e, items.id)}
                className='hover:cursor-pointer border bg-purple-900 text-white hover:bg-purple-600 border-black rounded-xl w-[100%] p-[5px]'
              >
                <MdDelete />
              </button>
            </div>
          </div>
        })}
      </div>
    </>
  )
}

export default App
