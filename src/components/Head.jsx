import React from 'react'

const Head = () => {
    return (
        <div className="grid grid-flow-col p-5 shadow-lg items-center">
            <div className="flex col-span-1 gap-2">
                <img className="h-8" alt="menu" src="https://www.svgrepo.com/show/506800/burger-menu.svg" />
                <img className="h-8" alt="youtube-logo" src="https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/YouTube_full-color_icon_%282017%29.svg/960px-YouTube_full-color_icon_%282017%29.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail" />
            </div>
            <div className="col-span-10 text-center">
                <input className="w-1/2 border border-gray-400 p-2 rounded-l-full focus:ring-1" type="text" placeholder="Search" />
                <button className="p-2 border border-gray-400 rounded-r-full">🔍</button>
            </div>
            <div className="col-span-1">
                <img className="h-8" alt="user" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIlA6bJtRIjslWV6Sh-l2BHcvtVEbDbV236R-_ONObVg&s=10" />
            </div>
        </div>        
    )
}

export default Head