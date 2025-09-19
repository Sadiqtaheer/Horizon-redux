import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { loadPlayers } from "./store/playerSlice";

import Header from "./components/Header";
import PlayerForm from "./components/PlayerForm";
import PlayerTable from "./components/PlayerTable";
import ActionButtons from "./components/ActionButtons";
import Notification from "./components/Notification";

function App() {
  const dispatch = useDispatch();
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    async function fetchPlayers() {
      const res = await fetch("/samplePlayers.json");
      const data = await res.json();
      dispatch(loadPlayers(data));
    }
    fetchPlayers();
  }, [dispatch]);

  const showNotification = (message, type = "info") => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  return (
    <div style={{ padding: "2rem", textAlign: "center" }}>
      <Header />
      <PlayerForm notify={showNotification} />
      <PlayerTable notify={showNotification} />
      <ActionButtons notify={showNotification} />
      {notification && <Notification message={notification.message} type={notification.type} />}
    </div>
  );
}

export default App;