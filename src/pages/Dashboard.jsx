import Sidebar from "../components/Sidebar"
import Header from "../components/Header"
import BankCard from "../components/BankCard"
import FinanceChart from "../components/FinanceChart"
import ContactBox from "../components/ContactBox"

import "../styles/bank.css"

export default function Dashboard(){

    return(

        <div className="bank-layout">

            <Sidebar/>

            <div className="bank-main">

                <Header/>

                <h1>Dashboard</h1>

                <BankCard/>

                <div className="transfer-box">

                    <h3>Quick Transfer</h3>

                    <input placeholder="Account number"/>
                    <input placeholder="Amount"/>

                    <button>Send Money</button>

                </div>

                <div className="chart-box">

                    <h3>Finance Overview</h3>

                    <FinanceChart/>

                </div>

                <ContactBox/>

            </div>

        </div>

    )

}