function Navbar(){

    return(

        <div style={nav}>

            <h2 style={{color:"white"}}>🏦 VQ Bank</h2>

            <div style={menu}>

                <a style={link}>Sản phẩm</a>
                <a style={link}>Công cụ</a>
                <a style={link}>Ưu đãi</a>
                <a style={link}>Tin tức</a>

            </div>

            <input placeholder="Tìm kiếm..." style={search}/>

        </div>

    )

}

const nav={
    display:"flex",
    justifyContent:"space-between",
    alignItems:"center",
    padding:"15px 40px",
    background:"#1e3a8a"
}

const menu={
    display:"flex",
    gap:"30px"
}

const link={
    color:"white",
    cursor:"pointer"
}

const search={
    padding:"8px",
    borderRadius:"6px",
    border:"none"
}

export default Navbar