import React, { useState, useEffect } from 'react';
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import { ToastContainer, toast, Bounce } from 'react-toastify';
import { getDatabase, ref, set, push, onValue, remove, update } from "firebase/database";
import { FaTrashAlt } from "react-icons/fa";
import { MdEdit } from "react-icons/md";





const Banner = () => {

const notify = () => {
  task == ""
  ? toast.error('please enter your task', {
    position: "top-right",
    autoClose: 2000,
    hideProgressBar: false,
    closeOnClick: false,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
    theme: "dark",
    transition: Bounce,
    }):
    toast.success('Successfully submitted your task!', {
      position: "top-right",
      autoClose: 2000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
      transition: Bounce,
      });
    
  }
const [task,setTask] = useState('');
const [taskError,setTaskError] = useState('');
const [alltasks, setAllTasks] = useState([]);
const [edit, setEdit] = useState(false);
const [id, setId] = useState(0);
const [editTask, setEditTask] = useState("");

const notify2 = () => {
task == "" ?
    toast.error('please update your task', {
      position: "top-right",
      autoClose: 2000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
      transition: Bounce,
      }):
      toast.success('Successfully updated your task!', {
        position: "top-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        transition: Bounce,
        });
  
  
}

const handleTask = (e) =>{
  setTask(e.target.value);
}
const handleSubmit = (e) =>{
  e.preventDefault();
  if(!task){
    // setTaskError("please enter your task");
    // alert("please enter your task")
    notify();
  }
  else{
    const db = getDatabase();
    const tasksRef = ref(db, 'todo/');
    const newTaskRef = push(tasksRef);

    set(newTaskRef, {
      todoname: task,
    }).then(()=>{
      notify()
    })
  }
};
useEffect(()=>{
    const db = getDatabase();
    const todoRef = ref(db, 'todo/');
    onValue(todoRef, (snapshot) => {
    const data = snapshot.val();
    const Arr = [];
    // console.log(data);
    snapshot.forEach((item) =>{
      Arr.push({value:item.val(), id: item.key});
     
      // console.log(Arr);
    })
    setAllTasks(Arr);
    });
},[])

const handleDelete = (id) =>{
  const db = getDatabase();
  remove(ref(db, 'todo/' + id)).then(() =>{
    toast.error('Your task has been deleted', {
      icon: <FaTrashAlt className='text-red-500'/>,
      position: "top-right",
      autoClose: 2000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
      transition: Bounce,
      })
  })
}

const handleEdit = (id, value) =>{
  setEdit(!edit);
  setId(id);
  setEditTask(value);
}
const handleUpdate = (e) =>{
  e.preventDefault();
  if(!task){
      notify2();
  }
  else{
    const db = getDatabase();
  update(ref(db, 'todo/' + id),{
    todoname: editTask,
  }).then(() => {
    notify2();
  })
  }
  
  setEditTask("");
}
     
  return (
    <>
      <form className="max-w-sm mx-auto mt-20 mb-20">
            <ToastContainer
            position="top-right"
            autoClose={2000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick={false}
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="dark"
            transition={Bounce}
      />
        <div className="mb-5">
          <h1 className='text-center text-blue-800 mb-8'>TODO Application</h1>
          <label htmlFor="text" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"></label>
          
          {
            !edit ? (
              <input value={task} onChange={handleTask} type="text" id="text" className="bg-gray-50 border border-blue-400 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Enter your task"/>

            ):(
              <input value={editTask} onChange={(e) => setEditTask(e.target.value)} type="text" id="text" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Update your task"/>

            )
          }
        </div>
        
        
        <div className="flex items-start mb-5">
          <div className="flex items-center h-5">
            <input id="remember" type="checkbox" defaultValue className="w-4 h-4 border border-gray-300 rounded-sm bg-gray-50 focus:ring-3 focus:ring-blue-300 dark:bg-gray-700 dark:border-gray-600 dark:focus:ring-blue-600 dark:ring-offset-gray-800 dark:focus:ring-offset-gray-800"/>
          </div>
          <label htmlFor="remember" className="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300">Remember me</label>
        </div>
        {
          !edit ? (
            <button onClick={handleSubmit} type="submit" className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 
        focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center
         dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Submit</button>
          )
          : (
            <button onClick={handleUpdate} type="submit" className="text-white bg-green-700 hover:bg-green-800 focus:ring-4 
        focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center
         dark:bg-green-600 dark:hover:bg-green-700 dark:focus:ring-blue-800">Update</button>
          )

        }
        

         



            <ul className="mt-10 w-full text-sm font-medium text-gray-900 bg-white border border-green-600 rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white">
                {
                  alltasks.map((item, index)=>{
                   return(
                    <li key={index} className="w-full px-4 py-2 border-b border-gray-200 rounded-t-lg dark:border-gray-600 flex justify-between items-center">
                    {item.value.todoname}
                    <div className='flex gap-2'>
                    <button type='button' onClick={()=>handleEdit(item.id, item.value.todoname)} className='px-4 py-2 bg-green-600'><MdEdit className='text-white'/>
                    </button>
                    <button type='button' onClick={()=>handleDelete(item.id)} className='px-4 py-2 bg-red-600'><FaTrashAlt className='text-white'/></button>
                    </div>

                  </li>
                   )

                  })
                }
            </ul>

      </form>
    </>
  )
}

export default Banner
