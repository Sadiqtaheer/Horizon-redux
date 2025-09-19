import React from "react";
import { useDispatch } from "react-redux";
import { sortByDuration, showTop3, resetTable } from "../store/playerSlice";

function ActionButtons({ notify }) {
  const dispatch = useDispatch();

  return (
    <div style={{ marginTop: "2rem" }}>
      <button
        onClick={() => {
          dispatch(sortByDuration());
          notify("Sorted by Duration", "info");
        }}
      >
        Sort by Duration
      </button>
      <button
        onClick={() => {
          dispatch(showTop3());
          notify("Showing Top 3", "success");
        }}
      >
        Show Top 3
      </button>
      <button
        onClick={() => {
          dispatch(resetTable());
          notify("Table Reset", "info");
        }}
      >
        Reset
      </button>
    </div>
  );
}

export default ActionButtons;