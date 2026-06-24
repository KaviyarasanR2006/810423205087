export const fetchNotifications = async () => {
  const token = localStorage.getItem("token");

  const response = await fetch(
    "http://4.224.186.213/evaluation-service/notifications",
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  const data = await response.json();
  return data.notifications || [];
};
