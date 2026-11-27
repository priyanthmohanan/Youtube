import React from 'react'

const Button = ({ name }) => {
  return (
    <div>
        <button className="bg-gray-200 py-2 px-4 mx-2 rounded-2xl">{name}</button>
    </div>
  )
}

export default Button