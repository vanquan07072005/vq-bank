import {useState} from "react"

function Transfer({addTransaction}){

    const [account,setAccount]=useState("")
    const [amount,setAmount]=useState("")

    function sendMoney(){

        if(!account || !amount) return

        addTransaction({
            account,
            amount,
            date:new Date().toLocaleString()
        })

        setAccount("")
        setAmount("")

    }

    return(

        <div style={box}>

            <h3>Quick Transfer</h3>

            <input
                placeholder="Account number"
                value={account}
                onChange={e=>setAccount(e.target.value)}
                style={input}
            />

            <input
                placeholder="Amount"
                value={amount}
                onChange={e=>setAmount(e.target.value)}
                style={input}
            />

            <button onClick={sendMoney} style={btn}>
                Send Money
            </button>

        </div>

    )

}

const box={
    background:"white",
    padding:"25px",
    borderRadius:"12px",
    width:"300px",
    boxShadow:"0 4px 10px rgba(0,0,0,0.1)"
}

const input={
    display:"block",
    width:"100%",
    padding:"10px",
    marginTop:"10px",
    borderRadius:"6px",
    border:"1px solid #ccc"
}

const btn={
    marginTop:"15px",
    padding:"10px",
    width:"100%",
    background:"#1e3a8a",
    color:"white",
    border:"none",
    borderRadius:"8px"
}

export default Transfer