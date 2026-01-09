<template>
  <div class="w-full flex flex-col gap-4">
    <MetarialList />
    <MetarialForm class="sticky top-2" />
  </div>
</template>
<script lang="ts">
import { useItemStore } from '@/stores/items';
import { useServerStore } from '@/stores/server';
import type { AlbionRecipeMetarial } from '@/types/albionItem';
import { defineAsyncComponent } from 'vue';

export default {
  components: {
    MetarialList: defineAsyncComponent(() => import("@/components/items/MetarialList.vue")),
    MetarialForm: defineAsyncComponent(() => import("@/components/items/MetarialForm.vue")),
  },
  data() {
    return {
      filter: "",
      body: { prefix: "albion", resource: "metarials" },
      server: useServerStore(),
      itemStore: useItemStore()
    }
  },
  methods: {
    async getItems() {
      const data = await this.server.get<AlbionRecipeMetarial[]>(this.body)
      if (data) this.itemStore.metarials = data
    },
    async removeItem(id: number) {
      const result = await this.server.delete({ ...this.body, body: { id } }).catch(() => false)
      if (result) {
        const index = this.itemStore.metarials.findIndex(i => i.id == id)
        if (index != -1) this.itemStore.metarials.splice(index, 1)
      }
    }
  },
  mounted() {
    this.getItems()
  }
}
</script>
