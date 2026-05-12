import { useEffect, useState } from "react";

function App() {
  const [songs, setSongs] = useState([]);

  const [form, setForm] = useState({
    title: "",
    artist: "",
    album: "",
    duration: "",
    link: "",
  });

  const API = "http://localhost:3000/api/songs";

  // LOAD SONGS
  const loadSongs = async () => {
    const res = await fetch(API);
    const data = await res.json();
    setSongs(data);
  };

  useEffect(() => {
    loadSongs();
  }, []);

  // INPUT CHANGE
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // SUBMIT SONG
  const handleSubmit = async (e) => {
    e.preventDefault();

    await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    setForm({
      title: "",
      artist: "",
      album: "",
      duration: "",
      link: "",
    });

    loadSongs();
  };

  return (
    <div className="app">
      <h1>🎵 Spotify Clone (CRA)</h1>

      <form onSubmit={handleSubmit} className="form">
        <input name="title" placeholder="Title" value={form.title} onChange={handleChange} />
        <input name="artist" placeholder="Artist" value={form.artist} onChange={handleChange} />
        <input name="album" placeholder="Album" value={form.album} onChange={handleChange} />
        <input name="duration" placeholder="Duration" value={form.duration} onChange={handleChange} />
        <input name="link" placeholder="Link" value={form.link} onChange={handleChange} />

        <button type="submit">Add Song</button>
      </form>

      <div className="songs">
        {songs.map((song) => (
          <div className="card" key={song.id}>
            <h3>{song.title}</h3>
            <p>{song.artist}</p>
            <p>{song.album}</p>
            <p>{song.duration}</p>

            <a href={song.link} target="_blank" rel="noreferrer">
              Play
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;