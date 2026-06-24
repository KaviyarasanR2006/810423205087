function NotificationCard({ item }) {
  return (
    <div
      style={{
        border: "1px solid black",
        padding: "10px",
        margin: "10px"
      }}
    >
      <h3>{item.type}</h3>
      <p>{item.message}</p>
    </div>
  );
}

export default NotificationCard;