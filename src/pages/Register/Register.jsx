import React from 'react'
import { useState } from 'react'
import Button from '../../Components/Button/Button'
import Input from '../../Components/Input/Input'
import './Register.css'
import { Link } from 'react-router'
function Register() {
        const [name, setName]=useState("")
      const [password, setPassword]=useState("")
      const [email, setEmail]=useState("")

function handleSubmit(e) {
    e.preventDefault()
    alert(`Login successful!\nName: ${name}\nPassword: ${password}`)
  }
  return (
    <div className='form-styling'>
      <h1>Register</h1>
         <form onSubmit={handleSubmit}>

            <label>Username:</label>
            <Input type="text" placeholder="Enter your name" onChange={setName} value={name}/>

               <label>Password:</label>
            <Input type="password" placeholder="Enter your password" onChange={setPassword} value={password}/>

               <label>Email:</label>
              <Input type="email" placeholder="Enter your email" onChange={setEmail} value={email}/>
            <Button type='button' >Login</Button>
                      <p>
                    Already registered? <Link to="/login">Login</Link>
                  </p>
        </form>
      
    </div>
  )
}

export default Register
