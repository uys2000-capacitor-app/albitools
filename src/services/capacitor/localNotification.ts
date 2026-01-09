import { LocalNotifications } from '@capacitor/local-notifications'

export const checkPermissions = () => {
  return LocalNotifications.checkPermissions()
}
export const checkExactNotificationSetting = () => {
  return LocalNotifications.checkExactNotificationSetting()
}
export const requestPermissions = () => {
  return LocalNotifications.requestPermissions()
}
export const changeExactNotificationSetting = () => {
  return LocalNotifications.changeExactNotificationSetting()
}
export const getPending = () => {
  return LocalNotifications.getPending()
}
export const schedule = (id: number, title: string, body: string, date: Date) => {
  return LocalNotifications.schedule({
    notifications: [{ id, title, body, schedule: { at: date, allowWhileIdle: true } }],
  })
}

export const unschedule = (id: number) => {
  return LocalNotifications.cancel({
    notifications: [{ id }],
  })
}
