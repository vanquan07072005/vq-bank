function Hero(){

    return(

        <div style={hero}>

            <h1>Thẻ VQ Platinum</h1>

            <p>Hoàn tiền lên tới 5%</p>

            <button style={btn}>Mở thẻ ngay</button>

        </div>

    )

}

const hero={
    background:"linear-gradient(90deg,#1e3a8a,#2563eb)",
    color:"white",
    padding:"80px",
    borderRadius:"15px",
    marginBottom:"40px"
}

const btn={
    padding:"12px 25px",
    background:"white",
    border:"none",
    borderRadius:"8px",
    marginTop:"20px"
}

export default Hero