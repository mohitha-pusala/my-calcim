function Footer(){
    const currentYear=new Date();
    const year=currentYear.getFullYear();
    return <div className="footer">
        <p>© Copyright {year}</p>
    </div>
}

export default Footer;