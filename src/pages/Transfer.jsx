import { useState } from "react"

export default function Transfer(){

    const [toEmail,setToEmail] = useState("")
    const [amount,setAmount] = useState("")

    const sendMoney = async ()=>{

        await fetch("http://localhost:8080/api/transfer",{

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({

                fromEmail:"test@gmail.com",

                toEmail:toEmail,

                amount:amount

            })

        })

        alert("Transfer success")

    }

    return(

        <div style={{padding:"40px"}}>

            <h2>Transfer Money</h2>

            <input
                placeholder="Receiver email"
                onChange={(e)=>setToEmail(e.target.value)}
            />

            <br/><br/>

            <input
                placeholder="Amount"
                onChange={(e)=>setAmount(e.target.value)}
            />

            <br/><br/>

            <button onClick={sendMoney}>
                Send Money
            </button>

        </div>

    )

}