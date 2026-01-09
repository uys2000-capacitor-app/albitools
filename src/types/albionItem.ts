export interface AlbionItem {
  id: number
  name: string
  tier: number
  enchantment: number
  category: string
  weight: number
}

export interface AlbionRecipe {
  id: number
  item_id: number
  item_quantity: number
  station: string
  city: string
}

export interface AlbionRecipeMetarial {
  id: number
  recipe_id: number
  item_id: number
  item_quantity: number
}
