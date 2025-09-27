import * as Notifications from 'expo-notifications';

Notifications.setNotificationHandler({
  handleNotification: async () => ({ shouldShowAlert: true, shouldPlaySound: false, shouldSetBadge: false })
});

export async function requestPermissions() {
  const { status } = await Notifications.requestPermissionsAsync();
  return status === 'granted';
}

export async function scheduleTaskReminder(id: number, title: string, when: Date) {
  await Notifications.scheduleNotificationAsync({
    content: { title: 'Lembrete', body: title, data: { taskId: id } },
    trigger: when
  });
}
