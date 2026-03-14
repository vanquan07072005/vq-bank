import { useEffect,useState } from "react"

export default function History(){

    const [transactions,setTransactions] = useState([])

    useEffect(()=>{

        fetch("http://localhost:8080/api/transactions/test@gmail.com")
            .then(res=>res.json())
            .then(data=>setTransactions(data))

    },[])

    return(

        <div style={{padding:"40px"}}>

            <h2>Transaction History</h2>

            <table>

                <thead>

                <tr>
                    <th>From</th>
                    <th>To</th>
                    <th>Amount</th>
                </tr>

                </thead>

                <tbody>

                {transactions.map((t,index)=>(

                    <tr key={index}>
                        <td>{t.senderEmail}</td>
                        <td>{t.receiverEmail}</td>
                        <td>{t.amount}</td>
                    </tr>

                ))}

                </tbody>

            </table>

        </div>

    )

}