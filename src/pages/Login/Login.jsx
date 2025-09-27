import React from 'react'
import { useState } from 'react'
import Input from '../../Components/Input/Input'
import Button from '../../Components/Button/Button'
import './Login.css'
import { Link } from 'react-router'

function Login() {
    const [name, setName]=useState("")
  const [password, setPassword]=useState("")
  function handleSubmit(e) {
    e.preventDefault()
    alert(`Login successful!\nName: ${name}\nPassword: ${password}`)
  }

  return (
    <div className='Form-styling'>
      
        <form onSubmit={handleSubmit}>
            <h1>Login</h1>

             <label>Username:</label>
            <Input type="text" placeholder="Enter your name" onChange={setName} value={name}/>

               <label>Password:</label>
            <Input type="password" placeholder="Enter your password" onChange={setPassword} value={password}/>
            
            <Button type='submit' >Login</Button>
             <p>
        Haven't registered yet? <Link to="/register">Register</Link>
      </p>
        </form>
      
    </div>
  )
}

export default Login
