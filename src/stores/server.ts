import { defineStore } from 'pinia'
import {
  UServer,
  type UAuthRegister,
  type UAuthLogin,
  type UDataGet,
  type UDataInsert,
  type UDataUpdate,
  type UDataDelete,
} from '@uys2000/u-server'
import { getPrefence, setPrefence } from '@/services/capacitor/preferences'
import type { UUser } from '@/types/user'
import { decodeUser } from '@/services/jwt'
export const useServerStore = defineStore('server', {
  state() {
    return {
      isLogged: false,
      server: null as UServer | null,
      user: null as UUser | null,
    }
  },
  actions: {
    async getToken() {
      const token = await getPrefence('utoken')
      if (token) {
        this.user = decodeUser(token)
        return token
      }
      return undefined
    },
    async setToken(token: string) {
      this.user = decodeUser(token)
      return await setPrefence('utoken', token)
    },
    async init() {
      this.server = new UServer({
        protocol: 'https://',
        host: 'server.mehmetuysal.dev',
        headers: { 'Content-Type': 'application/json' },
        getToken: this.getToken,
        setToken: this.setToken,
      })
    },
    async register(parameters: UAuthRegister) {
      if (this.server?.auth) return this.server.auth.register(parameters)
      return false
    },
    async login(parameters: UAuthLogin) {
      if (this.server?.auth) return this.server.auth.login(parameters)
      return false
    },
    async get<T>(parameters: UDataGet) {
      if (this.server?.data) return this.server.data.get<T>(parameters)
      return null
    },
    async insert<T>(parameters: UDataInsert<T>) {
      if (this.server?.data) return this.server.data.insert(parameters)
      return false
    },
    async update<T>(parameters: UDataUpdate<T>) {
      if (this.server?.data) return this.server.data.update(parameters)
      return false
    },
    async delete(parameters: UDataDelete) {
      if (this.server?.data) return this.server.data.delete(parameters)
      return false
    },
    async checkIsLogged() {
      if (!this.server) return false
      if (await this.server.data.getToken()) {
        this.isLogged = true
        return true
      }
    },
  },
})
