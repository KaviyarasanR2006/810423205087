import { useState } from "react";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [notifications, setNotifications] = useState([]);

  const addNotification = () => {
    const newNotification = {
      id: Date.now(),
      email,
      password,
    };

    setNotifications([...notifications, newNotification]);

    setEmail("");
    setPassword("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Notification Service</h1>

      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <br /><br />

      <button onClick={addNotification}>
        Store Notification
      </button>

      <hr />

      <h2>Stored Notifications</h2>

      {notifications.map((item) => (
        <div
          key={item.id}
          style={{
            border: "1px solid black",
            padding: "10px",
            margin: "10px 0",
          }}
        >
          <p><b>Email:</b> {item.email}</p>
          <p><b>Password:</b> {item.password}</p>
        </div>
      ))}
    </div>
  );
}

export default App;