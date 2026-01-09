export type AlbionCityName =
  | 'fort-sterling'
  | 'lymhurst'
  | 'bridgewatch'
  | 'martlock'
  | 'thetford'
  | 'caerleon'
  | 'brecilien'

export type AlbionIslandPlotType = 'farm' | 'herb' | 'pasture' | 'kennel' | 'laborer'

export interface AlbionIslandTimer {
  order: number
  cityName: AlbionCityName
  plotType: AlbionIslandPlotType
  amount: number
  notificationId: number
  removed: boolean
}

export interface AlbionConsumable {
  id: string
  name: string
  requirements?: AlbionConsumable[]
}

export interface AlbionItemRequirment {
  id: number
  map_id: number
  name: string
  amount: number
  reqirements: AlbionItemRequirment[]
}
export interface AlbionItem {
  id: number
  name: string
  reqirements: AlbionItemRequirment[]
}
