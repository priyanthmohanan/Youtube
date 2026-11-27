import React from 'react'
import { useDispatch } from 'react-redux';
import { toggleNav, openNav } from '../utils/navSlice'
import { Link } from 'react-router-dom';
const Head = () => {

  const dispatch = useDispatch();

  return (
    <div className="grid grid-flow-col p-5 shadow-lg items-center fixed top-0 left-0 w-screen bg-white z-20">
      <div className="flex col-span-1 gap-2">
        <img className="h-8 cursor-pointer" onClick={() => dispatch(toggleNav())} alt="menu" src="https://www.svgrepo.com/show/506800/burger-menu.svg" />
        <Link to="/">
          <img onClick={()=>dispatch(openNav())} className="h-8" alt="youtube-logo" src="https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/YouTube_full-color_icon_%282017%29.svg/960px-YouTube_full-color_icon_%282017%29.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail" />
        </Link>
        <h1 className="text-xl font-bold">YouTube</h1>
      </div>
      <div className="col-span-10 text-center">
        <input className="w-1/2 border border-gray-400 p-2 rounded-l-full outline-none" type="text" placeholder="Search" />
        <button className="p-2 border border-gray-400 rounded-r-full">🔍</button>
      </div>
      <div className="col-span-1">
        <img className="h-8" alt="user" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIlA6bJtRIjslWV6Sh-l2BHcvtVEbDbV236R-_ONObVg&s=10" />
      </div>
    </div>
  )
}

export default Head