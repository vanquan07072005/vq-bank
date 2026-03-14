import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts"

const data = [

    {month:"Jan",income:4000,expense:2400},

    {month:"Feb",income:3000,expense:1398},

    {month:"Mar",income:5000,expense:3200},

    {month:"Apr",income:4780,expense:3908}

]

export default function FinanceChart(){

    return(

        <div style={{width:"100%",height:300}}>

            <ResponsiveContainer>

                <BarChart data={data}>

                    <XAxis dataKey="month"/>

                    <YAxis/>

                    <Tooltip/>

                    <Bar dataKey="income" fill="#2563eb"/>

                    <Bar dataKey="expense" fill="#ef4444"/>

                </BarChart>

            </ResponsiveContainer>

        </div>

    )

}