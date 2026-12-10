import React, { useContext } from 'react'
import { useState } from "react"
import { AuthContext } from '../../context/AuthContext.jsx';

const Login = () => {
    const {navigate} = useContext(AuthContext);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
  return (
    <div className="flex items-center justify-center w-full h-screen px-10">
            <form className="w-1/2 flex flex-col gap-4" onSubmit={(e)=>handleLogin(e)}>
                <div className="flex flex-col justify-center items-center">
                    <h1 className="text-2xl font-bold">Welcome Back 👋</h1>
                    <p>Login to your account</p>
                </div>
                <div className="flex flex-col">
                    <label htmlFor="label" className="mb-2">Email</label>
                    <input type="text" placeholder="Enter Email" className="outline outline-black rounded-md p-2" value={email} onChange={(e)=>setEmail(e.target.value)}/>
                </div>
                <div className="flex flex-col">
                    <label htmlFor="password" className="mb-2">Password</label>
                    <input type="text" placeholder="Enter Password" className="outline outline-black rounded-md p-2" value={password} onChange={(e)=>setPassword(e.target.value)}/>
                </div>
                <div className="flex flex-row-reverse text-blue-700 cursor-pointer"><p>Forget Password?</p></div>
                <button className="bg-blue-800 py-2 px-4 rounded-md text-white hover:bg-blue-700 cursor-pointer">Login</button>
                <p>Don't have an account?<span className="text-blue-700 pl-2 cursor-pointer" onClick={()=>navigate("/signup")}>Register</span></p>
            </form>
        </div>
  )
}

export default Login
