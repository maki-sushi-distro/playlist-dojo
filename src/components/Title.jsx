import "./Components.css";
//import { PLAYLIST_NAME, CURATOR } from "../constants";
function Title() {
  return (
    <>
      <div className="title-wrapper">
        <span className="logo-container">
          <img
            className="image-logo"
            src="https://static.freepnglogo.com/images/all_img/shazam-icon-8c6f.png"
            alt="shazam"
          />
          <h1 className="logo-text">Shazam</h1>
        </span>
        <p className="caption">Name songs in seconds</p>
      </div>
    </>
  );
}

export default Title;
