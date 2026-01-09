import type { UUser } from '@/types/user'
import { jwtDecode } from 'jwt-decode'
export const decodeUser = (token: string) => {
  try {
    const decodedPayload = jwtDecode(token)

    if ((decodedPayload as Record<string, object>).data) {
      console.log(decodedPayload)
      return (decodedPayload as Record<string, object>).data as UUser
    } else {
      console.debug('HATA: Token geçersiz formatta.')
      return null
    }
  } catch {
    console.debug('HATA: Token fonksiyonu patlatti lo.')
    return null
  }
}
