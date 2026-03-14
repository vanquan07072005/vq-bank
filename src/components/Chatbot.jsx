import { useState } from "react"
import "./Chatbot.css"

export default function Chatbot(){

    const [open,setOpen] = useState(false)
    const [msg,setMsg] = useState("")
    const [chat,setChat] = useState([])

    const send = () => {

        if(!msg) return

        setChat([...chat,{role:"user",text:msg}])

        setMsg("")

        setTimeout(()=>{

            setChat(prev=>[...prev,{role:"bot",text:"Xin chào, tôi là AI VQ Bank"}])

        },500)

    }

    return(

        <div>

            <button className="chat-btn"
                    onClick={()=>setOpen(!open)}
            >
                💬
            </button>

            {open && (

                <div className="chat-box">

                    <div className="chat-body">

                        {chat.map((c,i)=>(
                            <div key={i} className={c.role}>
                                {c.text}
                            </div>
                        ))}

                    </div>

                    <input
                        value={msg}
                        onChange={(e)=>setMsg(e.target.value)}
                        placeholder="Ask VQ Bank..."
                    />

                    <button onClick={send}>Send</button>

                </div>

            )}

        </div>

    )

}