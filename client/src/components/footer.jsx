import "./footer.css";
function Footer() {
  return (
    <footer className="footer">
     <div className="footer_container">
        <div className="footer_colomn">
            <h3>Contact</h3>
            <ul>
                <li>Address</li>
                <li>Phone</li>
                <li>Email</li>
            </ul>
        </div>
        <div className="footer_colomn">
            <h3>About Us</h3>
            <ul>
                <li>Company</li>
                <li>Our Story</li>
                <li>Careers</li>
            </ul>
     </div>
     </div>
     <div className="footer_bottom">
        <p>&copy; 2025 InChrg. All rights reserved.</p>
     </div>
    </footer>
  )
}

export default Footer;