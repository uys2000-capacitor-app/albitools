export interface UUser {
  id: number
  username: string
  role: 'admin' | 'editor' | 'user'
}
