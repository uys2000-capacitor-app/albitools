<template>
  <div class="p-4 flex flex-col gap-4">
    <div class="bg-success text-success-content rounded-box p-4" v-if="server.isLogged">
      You are Signed {{ server.user?.username }} as {{ server.user?.role }}
    </div>
    <form class="form" @submit.prevent="login">
      <h2 class="flex items-center justify-between">
        <span>
          Register/Login
        </span>
        <span>
          <div class="tooltip tooltip-left" data-tip="This is only for syncing your usage between your devices.">
            <IInfo class="fill-info size-6" />
          </div>
          <div class="tooltip tooltip-left" data-tip="Do NOT use your Albion Account">
            <IError class="fill-error size-6" />
          </div>
        </span>
      </h2>
      <label class="floating-label">
        <span>User Name</span>
        <input type="text" placeholder="User Name" class="input input-md w-full max-w-full" v-model="username" />
      </label>
      <label class="floating-label">
        <span>Password</span>
        <input type="text" placeholder="Password" class="input input-md w-full max-w-full" v-model="password" />
      </label>
      <div class="flex flex-nowrap overflow-hidden gap-4">
        <input class="btn btn-neutral shrink w-full" type="submit" value="Login" @click="login">
        <input class="btn btn-neutral shrink w-full" type="button" value="Register" @click="register">
      </div>
    </form>
  </div>
</template>

<script lang="ts">
import { useServerStore } from '@/stores/server';
import { defineAsyncComponent } from 'vue';

export default {
  components: {
    IInfo: defineAsyncComponent(() => import("@/components/icon/IInfo.vue")),
    IError: defineAsyncComponent(() => import("@/components/icon/IError.vue"))
  },
  data() {
    return {
      server: useServerStore(),
      username: "",
      password: ""
    }
  },
  methods: {
    async login() {
      await this.server.login({ username: this.username, password: this.password })
      this.server.checkIsLogged()
    },
    async register() {
      const result = await this.server.register({ username: this.username, password: this.password })
      if (result) await this.login()
    }
  }
}

</script>
<style scoped>
@reference "@/assets/main.css";

.form {
  @apply flex flex-col gap-3 p-4;
  @apply bg-base-200 rounded-box;
}
</style>
