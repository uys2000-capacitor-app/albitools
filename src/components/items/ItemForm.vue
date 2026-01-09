<template>
  <DCollapse class="bg-base-200 ">
    <template #title>
      <div class="p-2">
        Add Item
      </div>
    </template>
    <template #content>
      <form class="flex flex-col gap-4" @submit.prevent="submit">
        <label class="floating-label">
          <span>Item Id</span>
          <input type="number" placeholder="Item Id" class="input w-full max-w-full" v-model="itemStore.itemForm.id" />
        </label>
        <label class="floating-label">
          <span>Item Name</span>
          <input type="text" placeholder="Item Name" class="input w-full max-w-full"
            v-model="itemStore.itemForm.name" />
        </label>
        <label class="floating-label">
          <span>Item Tier</span>
          <select class="select w-full max-w-full" v-model="itemStore.itemForm.tier">
            <option :value="1">1</option>
            <option :value="2">2</option>
            <option :value="3">3</option>
            <option :value="4">4</option>
            <option :value="5">5</option>
            <option :value="6">6</option>
            <option :value="7">7</option>
            <option :value="8">8</option>
          </select>
        </label>
        <label class="floating-label">
          <span>Item Enchantment</span>
          <select class="select w-full max-w-full" v-model="itemStore.itemForm.enchantment">
            <option :value="0">0</option>
            <option :value="1">1</option>
            <option :value="2">2</option>
            <option :value="3">3</option>
            <option :value="4">4</option>
          </select>
        </label>
        <label class="floating-label">
          <span>Category</span>
          <input type="text" placeholder="Category" class="input w-full max-w-full"
            v-model="itemStore.itemForm.category" />
        </label>
        <label class="floating-label">
          <span>Weight</span>
          <input type="text" placeholder="Weight" class="input w-full max-w-full"
            v-model.number="itemStore.itemForm.weight" />
        </label>
        <input class="btn btn-neutral" type="submit" value="create/update">
      </form>
    </template>
  </DCollapse>
</template>
<script lang="ts">
import { useItemStore } from '@/stores/items';
import { useServerStore } from '@/stores/server';
import type { AlbionItem } from '@/types/albionItem';
import { defineAsyncComponent } from 'vue';

export default {
  components: {
    DCollapse: defineAsyncComponent(() => import("@/components/common/DCollapse.vue")),
  },
  data() {
    return {
      itemStore: useItemStore(),
      server: useServerStore(),
      body: { prefix: "albion", resource: "items" },
    }
  },
  methods: {
    async getItems() {
      const data = await this.server.get<AlbionItem[]>(this.body)
      if (data) this.itemStore.items = data
    },
    async submit() {
      const item = { ...this.itemStore.itemForm }
      if (this.itemStore.itemForm.id == 0) {
        const body = { ...item } as Record<string, string | number>
        delete body.id;
        const result = await this.server.insert({ ...this.body, body: body }).catch(() => false)
        if (result) this.getItems()
      }
      else {
        const result = await this.server.update({ ...this.body, body: item }).catch(() => false)
        if (result) {
          const index = this.itemStore.items.findIndex(i => i.id == item.id)
          if (index != -1) this.itemStore.items[index] = { ...item }
        }
      }
    },
  },
}
</script>
