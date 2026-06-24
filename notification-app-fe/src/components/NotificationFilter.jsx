function NotificationCard({ item }) {
  return (
    <div>
      <h3>{item.type}</h3>
      <p>{item.message}</p>
      <small>{item.timestamp}</small>
      <hr />
    </div>
  );
}

export default NotificationCard;