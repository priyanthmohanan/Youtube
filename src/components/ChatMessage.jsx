import React from 'react'

const ChatMessage = ({name, message}) => {
  return (
    <div className='flex my-2'>
      <img className='w-8 h-8 rounded-full' src="https://cdn-icons-png.flaticon.com/512/147/147144.png" alt="user" />
      <div className="flex mx-1">
        <h3 className="font-bold mx-2">{name}</h3>
        <p>{message}</p>
      </div>
    </div>
  )
}

export default ChatMessage