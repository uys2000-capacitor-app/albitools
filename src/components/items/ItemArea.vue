<template>
  <div class="w-full flex flex-col gap-4">
    <ItemList />
    <ItemForm class="sticky top-2" />
  </div>
</template>
<script lang="ts">
import { useItemStore } from '@/stores/items';
import { useServerStore } from '@/stores/server';
import type { AlbionItem } from '@/types/albionItem';
import { defineAsyncComponent } from 'vue';

export default {
  components: {
    ItemList: defineAsyncComponent(() => import("@/components/items/ItemList.vue")),
    ItemForm: defineAsyncComponent(() => import("@/components/items/ItemForm.vue")),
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
