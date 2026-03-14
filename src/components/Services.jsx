function Services(){

    const services=[
        {
            title:"Dịch vụ kiều hối",
            desc:"Chuyển tiền quốc tế nhanh chóng"
        },
        {
            title:"Tiền gửi",
            desc:"Lãi suất hấp dẫn"
        },
        {
            title:"Thẻ VQ",
            desc:"Thanh toán toàn cầu"
        }
    ]

    return(

        <div style={wrap}>

            {services.map((s,i)=>(

                <div key={i} style={card}>

                    <h3>{s.title}</h3>

                    <p>{s.desc}</p>

                    <button>Xem chi tiết</button>

                </div>

            ))}

        </div>

    )

}

const wrap={
    display:"flex",
    gap:"30px",
    marginTop:"40px"
}

const card={
    background:"white",
    padding:"25px",
    borderRadius:"10px",
    width:"250px",
    boxShadow:"0 4px 10px rgba(0,0,0,0.1)"
}

export default Services