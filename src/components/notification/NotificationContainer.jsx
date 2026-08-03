"use client";

import NotificationCard from "./NotificationCard";
import useNotificationStore from "./notificationStore";

export default function NotificationContainer() {
  const notification = useNotificationStore(
    (state) => state.notification
  );

  const hideNotification = useNotificationStore(
    (state) => state.hideNotification
  );

  if (!notification) return null;

  return (
    <NotificationCard
      notification={notification}
      onClose={hideNotification}
    />
  );
}