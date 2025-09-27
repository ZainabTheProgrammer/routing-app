import React from 'react'

function Input(props) {
  return (
    <div>
        <input type={props.type}  value={props.value}placeholder={props.placeholder}  onChange={(e)=>props.onChange(e.target.value)}  />
      
    </div>
  )
}

export default Input
