import "./Footer.css"

function Footer(){

    return (
        <div className="footer-container">
            <p>©{ new Date().getFullYear() } by Peter Szepesi </p>
        </div>
    );
}

export default Footer;