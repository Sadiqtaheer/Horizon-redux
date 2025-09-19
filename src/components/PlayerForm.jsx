import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addPlayer } from "../store/playerSlice";

function PlayerForm({ notify }) {
  const dispatch = useDispatch();
  const [name, setName] = useState("");
  const [duration, setDuration] = useState("");
  const [score, setScore] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !duration || !score) {
      notify("Please fill all fields", "error");
      return;
    }
    dispatch(addPlayer({ name, duration: parseInt(duration), score: parseInt(score) }));
    notify(`Player "${name}" added successfully!`, "success");
    setName("");
    setDuration("");
    setScore("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "2rem" }}>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Player Name" />
      <input value={duration} onChange={(e) => setDuration(e.target.value)} type="number" placeholder="Duration" />
      <input value={score} onChange={(e) => setScore(e.target.value)} type="number" placeholder="Score" />
      <button type="submit">Add Player</button>
    </form>
  );
}

export default PlayerForm;