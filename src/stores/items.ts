import type { AlbionCity } from '@/types/albionCity'
import type { AlbionItem, AlbionRecipe, AlbionRecipeMetarial } from '@/types/albionItem'
import type { AlbionStation } from '@/types/albionStation'
import { defineStore } from 'pinia'

export const useItemStore = defineStore('item', {
  state() {
    return {
      items: [] as AlbionItem[],
      recipes: [] as AlbionRecipe[],
      metarials: [] as AlbionRecipeMetarial[],
      itemForm: {
        id: 0,
        name: '',
        tier: 1,
        enchantment: 0,
        category: '',
        weight: 0,
      } as AlbionItem,
      recipeForm: {
        id: 0,
        item_id: 0,
        item_quantity: 1,
        station: '' as AlbionStation,
        city: '' as AlbionCity,
      } as AlbionRecipe,
      metarialForm: {
        id: 0,
        recipe_id: 0,
        item_id: 0,
        item_quantity: 1,
      } as AlbionRecipeMetarial,
    }
  },
  actions: {},
})
