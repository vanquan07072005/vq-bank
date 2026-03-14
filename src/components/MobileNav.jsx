import { useNavigate } from "react-router-dom"

export default function MobileNav(){

    const navigate = useNavigate()

    return(

        <div className="mobile-nav">

            <button onClick={()=>navigate("/dashboard")}>
                🏠
            </button>

            <button onClick={()=>navigate("/transfer")}>
                💸
            </button>

            <button onClick={()=>navigate("/history")}>
                📜
            </button>

            <button onClick={()=>navigate("/profile")}>
                👤
            </button>

        </div>

    )

}