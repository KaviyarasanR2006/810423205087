import NotificationCard from "../components/NotificationCard";
import { useNotifications } from "../hooks/useNotifications";

function NotificationsPage() {
  const notifications = useNotifications();

  return (
    <div>
      <h1>Notifications</h1>

      {notifications.map((item) => (
        <NotificationCard
          key={item.id}
          item={item}
        />
      ))}
    </div>
  );
}

export default NotificationsPage;