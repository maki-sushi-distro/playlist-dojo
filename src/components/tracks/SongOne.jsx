import "./SongList.css";
import { PLAYLIST_NAME, CURATOR } from "../../constants";

export default function SongOne() {
  function hype(text) {
    return text.toUpperCase() + " 🔥";
  }
  const plays = 3;
  const isLive = true;

  return (
    <>
      <img
        className="cover-photo"
        src="https://images.genius.com/228584f8b0da354834088e4874707f88.1000x1000x1.png"
        alt="song-cover"
      />
      <h3 className="song-title">Nang Iwan</h3>
      <p>This Band</p>
      <p className="song-details">{PLAYLIST_NAME}</p>
      <p className="song-details">by {CURATOR}</p>
      <p className="song-details"> {plays * 4} plays across 3 devices</p>
      <p className="live-play">
        {isLive ? "Listening live now." : "Playing from your saved queue."}
      </p>
      <p className="song-details">{hype("now playing")}</p>
    </>
  );
}
