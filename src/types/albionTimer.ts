import { schedule, unschedule } from '@/services/capacitor/localNotification'
import type { AlbionCity } from './albionCity'
import type { AlbionFarmProduct, AlbionFarmSeed } from './albionFarm'
import type { AlbionHerbProduct, AlbionHerbSeed } from './albionHerb'
import type { AlbionPlotType } from './albionIsland'
import type { AlbionPastureAnimal } from './albionPasture'

export interface AlbionTimerConstructor {
  id: number
  city: AlbionCity

  plotType: AlbionPlotType | string
  plotInput: AlbionFarmSeed | AlbionHerbSeed | AlbionPastureAnimal | string
  plotOutput: AlbionFarmProduct | AlbionHerbProduct | AlbionPastureAnimal | string

  plotCount: number
  plotRequirmentAmount: number

  timestamp: number
  requiredTimestamp: number
}
export class AlbionTimer {
  id!: number
  order!: number
  city!: AlbionCity

  plotType!: AlbionPlotType | string
  plotInput!: AlbionFarmSeed | AlbionHerbSeed | AlbionPastureAnimal | string
  plotOutput!: AlbionFarmProduct | AlbionHerbProduct | AlbionPastureAnimal | string

  plotCount!: number
  plotRequirmentAmount!: number

  startTimestamp!: number
  requiredTimestamp!: number
  get endTimestamp() {
    return this.startTimestamp + this.requiredTimestamp
  }
  deleted: boolean = false
  constructor(parameters: AlbionTimerConstructor) {
    this.id = parameters.id
    this.order = parameters.id
    this.city = parameters.city
    this.plotType = parameters.plotType
    this.plotInput = parameters.plotInput
    this.plotOutput = parameters.plotOutput
    this.plotCount = parameters.plotCount
    this.plotRequirmentAmount = parameters.plotRequirmentAmount
    this.startTimestamp = parameters.timestamp
    this.requiredTimestamp = parameters.requiredTimestamp
  }

  schedule() {
    this.startTimestamp = Date.now()
    schedule(
      this.id,
      `${this.city} is Ready`,
      `${this.plotType} is read you can harvest it in ${this.city}`,
      new Date(this.endTimestamp),
    )
  }
  unschedule() {
    unschedule(this.id)
  }
}
