import React, { useEffect, useState } from 'react'
import Logo from "../assets/react.svg/"

const Navbar = () => {
     const [state, setState] = useState(false);
     const [color, setColor] = useState('bg-amber-800');
    const HandleClick = () =>{
       setState(!state);
    }
    const colorChange = () =>{
        color == 'bg-amber-800' ? setColor("bg-green-500") : setColor("bg-amber-800");
     }
    useEffect(() => {
        console.log(color)
    },[color])
    
  return (
    <>
        <nav>
            <div className="flex justify-between px-10 bg-black py-5 text-white">
                <div>
                <img src={Logo} alt="" />
                </div>
                <div>
                <ul className="flex gap-4">
                    <li>Home</li>
                    <li>Home</li>
                    <li>Home</li>
                    <li>Home</li>
                    <li>Home</li>

                </ul>
                </div>
                <div>
                <button className="px-4 py-1.5 bg-blue-400 rounded-full" onClick={HandleClick}>Click Here</button>
                </div>
            </div>

            {
                state?
                <div className={`h-80 ${color}`}>
                <h1>Hello</h1>
                <button className="px-4 py-1.5 bg-blue-400 rounded-full" onClick={colorChange}>Click Here</button>
                
                </div>: null

            }
            
        </nav>
    
    
    </>
  )
}

export default Navbar
