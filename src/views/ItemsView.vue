<template>
  <div class="flex flex-col p-4 gap-4">
    <p class="block bg-info text-info-content rounded-box p-4">
      Welcome to the Item Control Center! Only our brilliant admins can make changes here.
      Feel free to browse—all fields are visible to everyone—but editing is off-limits! :)
    </p>
    <button class="btn btn-neutral" @click="() => displayMode++">
      ChangeDisplayMode
    </button>
    <div v-if="displayMode % 2 == 0" class="flex flex-col lg:flex-row gap-4">
      <ItemArea />
      <RecipeArea />
      <MetarialArea />
    </div>
    <div v-if="displayMode % 2 == 1" class="flex flex-col lg:flex-row gap-4">
      <div class="w-full">
        <ItemList />
      </div>
      <div class="w-full">
        <RecipeList />
      </div>
      <div class="w-full">
        <MetarialList />
      </div>
      <div class="w-full flex flex-col gap-4">
        <div class="flex flex-col gap-4 sticky top-2">
          <ItemForm />
          <RecipeForm />
          <MetarialForm />
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { defineAsyncComponent } from 'vue';

export default {
  components: {
    ItemArea: defineAsyncComponent(() => import("@/components/items/ItemArea.vue")),
    RecipeArea: defineAsyncComponent(() => import("@/components/items/RecipeArea.vue")),
    MetarialArea: defineAsyncComponent(() => import("@/components/items/MetarialArea.vue")),
    ItemList: defineAsyncComponent(() => import("@/components/items/ItemList.vue")),
    ItemForm: defineAsyncComponent(() => import("@/components/items/ItemForm.vue")),
    RecipeList: defineAsyncComponent(() => import("@/components/items/RecipeList.vue")),
    RecipeForm: defineAsyncComponent(() => import("@/components/items/RecipeForm.vue")),
    MetarialList: defineAsyncComponent(() => import("@/components/items/MetarialList.vue")),
    MetarialForm: defineAsyncComponent(() => import("@/components/items/MetarialForm.vue")),
  },
  data() {
    return {
      displayMode: 0
    }
  }
}
</script>
<style lang="">

</style>
