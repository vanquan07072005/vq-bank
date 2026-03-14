import { useState } from "react"
import { useNavigate } from "react-router-dom"

function Login(){

    const navigate = useNavigate()

    const [email,setEmail] = useState("")
    const [password,setPassword] = useState("")

    const handleLogin = () => {

        if(email && password){
            navigate("/otp")
        }

    }

    return(

        <div style={page}>

            <div style={card}>

                <h1>🏦 VQ Bank</h1>

                <p>Digital Banking Login</p>

                <input
                    placeholder="Email"
                    value={email}
                    onChange={(e)=>setEmail(e.target.value)}
                    style={input}
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e)=>setPassword(e.target.value)}
                    style={input}
                />

                <button onClick={handleLogin} style={btn}>
                    Login
                </button>

            </div>

        </div>

    )

}

const page={
    height:"100vh",
    display:"flex",
    justifyContent:"center",
    alignItems:"center",
    background:"linear-gradient(120deg,#1e3a8a,#2563eb)"
}

const card={
    background:"white",
    padding:"40px",
    borderRadius:"15px",
    width:"350px",
    textAlign:"center"
}

const input={
    width:"100%",
    padding:"12px",
    marginTop:"10px",
    borderRadius:"6px",
    border:"1px solid #ccc"
}

const btn={
    marginTop:"20px",
    padding:"12px",
    width:"100%",
    background:"#1e3a8a",
    color:"white",
    border:"none",
    borderRadius:"8px"
}

export default Login