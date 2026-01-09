import type { AlbionConsumable } from '@/types/albion'

export const foods: AlbionConsumable[] = [
  {
    id: 'T1_MEAL_GRILLEDFISH',
    name: 'Grilled Fish',
    requirements: [
      {
        id: 'T1_FISHCHOPS',
        name: 'Chopped Fish',
      },
    ],
  },
]
