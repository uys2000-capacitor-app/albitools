<template>
  <DCollapse class="bg-base-200 ">
    <template #title>
      <div class="flex flex-row justify-between p-2 relative">
        <span>
          Items
        </span>
        <IRefresh class="absolute right-2 top-2 size-6 fill-base-content z-50" @click="getItems" />
      </div>
    </template>
    <template #content>
      <div class="flex flex-col gap-2">
        <label class="floating-label">
          <span>Filter</span>
          <input type="text" placeholder="Filter" class="input w-full max-w-full" v-model="filter" />
        </label>
        <template v-for="value in itemStore.items" :key="value.id">
          <ItemListItem
            v-if="!filter || value.name.toLocaleLowerCase().includes(filter.toLocaleLowerCase()) || value.category.toLocaleLowerCase().includes(filter.toLocaleLowerCase())"
            :item="value" @remove="removeItem" />
        </template>
      </div>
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
    IRefresh: defineAsyncComponent(() => import("@/components/icon/IRefresh.vue")),
    ItemListItem: defineAsyncComponent(() => import("@/components/items/ItemListItem.vue")),
  },
  data() {
    return {
      filter: "",
      body: { prefix: "albion", resource: "items" },
      server: useServerStore(),
      itemStore: useItemStore()
    }
  },
  methods: {
    async getItems() {
      const data = await this.server.get<AlbionItem[]>(this.body)
      if (data) this.itemStore.items = data
    },
    async removeItem(id: number) {
      const result = await this.server.delete({ ...this.body, body: { id } }).catch(() => false)
      if (result) {
        const index = this.itemStore.items.findIndex(i => i.id == id)
        if (index != -1) this.itemStore.items.splice(index, 1)
      }
    }
  },
  mounted() {
    this.getItems()
  }
}
</script>
