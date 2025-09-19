import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { removePlayer } from "../store/playerSlice";

function PlayerTable({ notify }) {
  const players = useSelector((state) => state.players.list);
  const dispatch = useDispatch();

  if (players.length === 0) {
    return <p>No players found</p>;
  }

  const sortedPlayers = [...players].sort((a, b) => b.score - a.score);

  return (
    <table border="1" style={{ margin: "auto", minWidth: "400px" }}>
      <thead>
        <tr>
          <th>Name</th>
          <th>Score</th>
          <th>Duration</th>
          <th>Position</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {sortedPlayers.map((p, idx) => (
          <tr key={p.id}>
            <td>{p.name}</td>
            <td>{p.score}</td>
            <td>{p.duration}</td>
            <td>{idx + 1}</td>
            <td>
              <button
                onClick={() => {
                  dispatch(removePlayer(p.id));
                  notify(`Player "${p.name}" removed`, "info");
                }}
              >
                Remove
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default PlayerTable;