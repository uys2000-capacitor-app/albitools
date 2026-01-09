<template>
  <DCollapse class="bg-base-200 ">
    <template #title>
      <div class="flex flex-row justify-between p-2 relative">
        <span>
          Metarials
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
        <template v-for="value in itemStore.metarials" :key="value.id">
          <MetarialListItem v-if="isFiltered(value)" :item="value" @remove="removeItem" />
        </template>
      </div>
    </template>
  </DCollapse>
</template>
<script lang="ts">
import { useItemStore } from '@/stores/items';
import { useServerStore } from '@/stores/server';
import type { AlbionRecipeMetarial } from '@/types/albionItem';
import { defineAsyncComponent } from 'vue';

export default {
  components: {
    DCollapse: defineAsyncComponent(() => import("@/components/common/DCollapse.vue")),
    IRefresh: defineAsyncComponent(() => import("@/components/icon/IRefresh.vue")),
    MetarialListItem: defineAsyncComponent(() => import("@/components/items/MetarialListItem.vue")),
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
    },
    isFiltered(metarial: AlbionRecipeMetarial) {
      const filter = this.filter.toLocaleLowerCase()

      const item = this.itemStore.items.find(i => i.id == metarial.item_id)
      const itemName = item?.name.toLocaleLowerCase()
      const itemCategory = item?.category.toLocaleLowerCase()
      if (!itemName) return false
      if (itemName.includes(filter)) return true
      if (!itemCategory) return false
      if (itemCategory.includes(filter)) return true
      return false
    }
  },
  mounted() {
    this.getItems()
  }
}
</script>
