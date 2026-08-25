import { useState } from 'react'
import '../App.css'
import axios from "axios"
import { useNavigate } from 'react-router-dom'

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3001"

function Container() {

    const navigate = useNavigate()
    const [uname, setuser] = useState("")
    const [pass, setpass] = useState("")
    const [message, setMessage] = useState("")
    

    const username = (e) => {
        setuser(e.target.value)
    }

    const password = (e) => {
        setpass(e.target.value)
    }

    const check = () => {
        if (uname.trim() === "" || pass.trim() === "") {
            setMessage("Please enter the details")
            return
        }

        setMessage("")
        axios.post(`${API_URL}/login`, { "username": uname, "password": pass })
        .then((data) => {
            if (data.data === true) {
                navigate("/success")
                console.log("login success")
            }
            else {
                setMessage("Invalid username or password")
            }
        })
        .catch(() => {
            setMessage("Unable to connect to the server")
        })
    }


    return (
        <main className="login-page">
            <header className="login-header">
                <span className="brand-name">NETFLIX</span>
            </header>
            <div className="login-panel">
                <h1>Sign In</h1>
                <input value={uname} onChange={username} type="email" name="email" placeholder="Email or phone number" />
                <input value={pass} onChange={password} type="password" name="password" placeholder="Password" />
                <button onClick={check}>Sign In</button>
                {message && <span className="login-error" role="alert">{message}</span>}
                <div className="login-options">
                    <label><input type="checkbox" /> Remember me</label>
                    <a href="#help">Need help?</a>
                </div>
                <p className="signup-prompt">New to Netflix? <a href="#signup">Sign up now.</a></p>
            </div>
        </main>

    )
}

export default Container
