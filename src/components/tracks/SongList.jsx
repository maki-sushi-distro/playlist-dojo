import "./SongList.css";
import SongOne from "./SongOne";
import SongTwo from "./SongTwo";
import SongThree from "./SongThree";
import Divider from "../Divider";

export default function SongList() {
  return (
    <section className="song-list">
      <div className="song-container">
        <SongOne />
      </div>
      <Divider />
      <div className="song-container">
        <SongTwo />
      </div>
      <Divider />
      <div className="song-container">
        <SongThree />
      </div>
    </section>
  );
}
