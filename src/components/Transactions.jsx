function Transactions({data}){

    return(

        <div style={box}>

            <h2>Transaction History</h2>

            <table style={table}>

                <thead>
                <tr>
                    <th>Account</th>
                    <th>Amount</th>
                    <th>Date</th>
                </tr>
                </thead>

                <tbody>

                {data.map((t,i)=>(

                    <tr key={i}>
                        <td>{t.account}</td>
                        <td>${t.amount}</td>
                        <td>{t.date}</td>
                    </tr>

                ))}

                </tbody>

            </table>

        </div>

    )

}

const box={
    marginTop:"40px",
    background:"white",
    padding:"25px",
    borderRadius:"12px"
}

const table={
    width:"100%",
    marginTop:"20px"
}

export default Transactions