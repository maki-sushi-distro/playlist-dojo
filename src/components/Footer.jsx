import "./Components.css";

function Footer() {
  //const year = "2006";

  return (
    <>
      <div className="footer-wrapper">
        <p> © All rights reserved {new Date().getFullYear()}</p>
      </div>
    </>
  );
}

export default Footer;
