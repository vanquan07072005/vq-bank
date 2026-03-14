import { useState } from "react"
import { useNavigate } from "react-router-dom"
import "../styles/bank.css"

export default function Otp(){

    const navigate = useNavigate()

    const [otp,setOtp] = useState("")

    function verify(){

        if(otp==="123456"){

            navigate("/dashboard")

        }else{

            alert("Wrong OTP")

        }

    }

    return(

        <div className="otp-page">

            <div className="otp-box">

                <h2>OTP Verification</h2>

                <input
                    placeholder="Enter OTP"
                    value={otp}
                    onChange={(e)=>setOtp(e.target.value)}
                />

                <button onClick={verify}>Verify</button>

            </div>

        </div>

    )

}