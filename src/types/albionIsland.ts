import { AlbionFarmProducts, AlbionFarmSeeds } from './albionFarm'
import { AlbionHerbProducts, AlbionHerbSeeds } from './albionHerb'
import { AlbionPastureAnimals, AlbionPastureOffsprings } from './albionPasture'

export type AlbionPlotType = 'Farm' | 'Herb' | 'Pasture' | 'Kennel' | 'Laborer'
export type AlbionPlotTypes = ['Farm', 'Herb', 'Pasture', 'Kennel', 'Laborer']
export const AlbionPlotTypes: AlbionPlotTypes = ['Farm', 'Herb', 'Pasture', 'Kennel', 'Laborer']

export const AlbionPlotItems = {
  Farm: {
    Inputs: AlbionFarmSeeds,
    Outputs: AlbionFarmProducts,
  },
  Herb: {
    Inputs: AlbionHerbSeeds,
    Outputs: AlbionHerbProducts,
  },
  Pasture: {
    Inputs: AlbionPastureOffsprings,
    Outputs: AlbionPastureAnimals,
  },
  Kennel: {
    Inputs: ['DOES NOT SUPPORTED'] as ['DOES NOT SUPPORTED'],
    Outputs: ['DOES NOT SUPPORTED'] as ['DOES NOT SUPPORTED'],
  },
  Laborer: {
    Inputs: ['DOES NOT SUPPORTED'] as ['DOES NOT SUPPORTED'],
    Outputs: ['DOES NOT SUPPORTED'] as ['DOES NOT SUPPORTED'],
  },
}
