import { useState } from "react";

const songs = [
  "Aaruyire",
  "Adiyae-Kolluthey",
  "Agasatha",
  "Ambikapathy",
  "Perfect",
  "Drivers License",
  "Mast Magan",
  "Unaku-Thaan"
];

export default function App() {
  const [search, setSearch] = useState("");

  const filteredSongs = songs.filter(song =>
    song.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div
      style={{
        maxWidth: "500px",
        margin: "50px auto",
        fontFamily: "Arial"
      }}
    >
      <h1>React Song Search 🎵</h1>

      <input
        type="text"
        placeholder="Search songs..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: "100%",
          padding: "12px",
          fontSize: "16px",
          borderRadius: "8px",
          marginBottom: "20px"
        }}
      />

      {filteredSongs.map((song, index) => (
        <div
          key={index}
          style={{
            padding: "10px",
            borderBottom: "1px solid #ddd"
          }}
        >
          🎵 {song}
        </div>
      ))}
    </div>
  );
}