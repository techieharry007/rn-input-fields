import { useEffect, useRef } from 'react';
import * as Notifications from 'expo-notifications';

export default function useNotificaion() {
  const notificationListener = useRef(null);
  const responseListener = useRef(null);

  useEffect(() => {
    notificationListener.current =
      Notifications.addNotificationReceivedListener(notification => {
        console.log('Notification Received:', notification);
      });

    responseListener.current =
      Notifications.addNotificationResponseReceivedListener(response => {
        console.log('User tapped notification:', response);
      });

    // return () => {
    //   Notifications?.removeNotificationSubscription(notificationListener.current);
    //   Notifications?.removeNotificationSubscription(responseListener.current);
    // };
  }, []);
}