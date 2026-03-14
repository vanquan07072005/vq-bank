import { BrowserRouter, Routes, Route } from "react-router-dom"

import Login from "./pages/Login"
import Dashboard from "./pages/Dashboard"
import Transfer from "./pages/Transfer"
import Profile from "./pages/Profile"
import History from "./pages/History"
import Otp from "./pages/Otp"

function App() {

    return (

        <BrowserRouter>

            <Routes>

                <Route path="/" element={<Login />} />

                <Route path="/dashboard" element={<Dashboard />} />

                <Route path="/transfer" element={<Transfer />} />

                <Route path="/profile" element={<Profile />} />

                <Route path="/history" element={<History />} />

                <Route path="/otp" element={<Otp />} />

            </Routes>

        </BrowserRouter>

    )

}

export default App