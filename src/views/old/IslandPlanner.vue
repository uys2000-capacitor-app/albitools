<template>
  <div class="max-h-full overflow-auto lg:flex">
    <div class="shrink-0 lg:h-full lg:flex lg:flex-col">
      <span class="block text-xl p-4">Select Target Craft</span>
      <div class="flex flex-col h-40 lg:h-full overflow-auto">
        <template v-for="item, itemsindex in items.filter(i => i.reqirements.length > 0)" :key="itemsindex">
          <div class="btn" @click="() => add(item)">
            {{ item.name }} +
          </div>
        </template>
      </div>
    </div>
    <div class="w-full flex flex-col overflow-hidden">
      <div class="grid grid-cols-2 lg:grid-cols-4 h-full overflow-hidden">
        <div class="flex flex-col h-full overflow-hidden">
          <span class="block text-xl p-4">Selected Crafts</span>
          <div class="flex flex-col h-40 lg:h-full overflow-auto">
            <template v-for="item, selectedItemsindex in selectedItems" :key="selectedItemsindex">
              <div class="btn">
                <input class="input input-xs w-14" type="number" v-model.number="item.m" @change="updateResult">
                <span class="w-32" @click="() => remove(selectedItemsindex)">
                  {{ item.item.name }}
                </span>
                <span @click="() => remove(selectedItemsindex)">
                  -
                </span>
              </div>
            </template>
          </div>
        </div>
        <div class="flex flex-col lg:h-full overflow-hidden">
          <span class="block text-xl p-4">Raw Products</span>
          <div class="flex flex-col h-40 lg:h-full overflow-auto">
            <template v-for="item, lastProductsindex in lastProducts" :key="lastProductsindex">
              <div class="btn">
                {{ item.item.name }}
              </div>
            </template>
          </div>
        </div>
        <div class="flex flex-col h-full overflow-hidden">
          <span class="block text-xl p-4">Build Type count</span>
          <div class="flex flex-col h-40 lg:h-full overflow-auto">
            <template v-for="item, resultindex in result" :key="resultindex">
              <div class="btn">
                <span class="w-28">{{ item.island }}</span>
                <span class="w-20">{{ item.plotType }}</span>
                <span class="w-4">{{ item.amount }}</span>
              </div>
            </template>
          </div>
        </div>
        <div class="flex flex-col h-full overflow-hidden">
          <span class="block text-xl p-4">Island Build count</span>
          <div class="flex flex-col h-40 lg:h-full overflow-auto">
            <template v-for="item, totalindex in total" :key="totalindex">
              <div class="btn">
                <span class="w-28">{{ item.island }}</span>
                <span class="w-4">{{ item.amount }}</span>
              </div>
            </template>
          </div>
        </div>
      </div>
      <div class="max-h-full overflow-hidden shrink-0">
        <island-planner-info class="lg:hidden" />
        <d-collapse class="hidden lg:grid max-h-full overflow-hidden">
          <template #title>
            Explanations
          </template>
          <template #content>
            <div class="h-full overflow-auto">
              <island-planner-info />
            </div>
          </template>
        </d-collapse>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import IslandPlannerInfo from '@/components/old/IslandPlannerInfo.vue';
import DCollapse from '@/components/common/DCollapse.vue';
import type { AlbionItem, AlbionItemRequirment } from '@/types/albion';
import { doGet } from '@uys2000/u-http';

export default {
  components: { DCollapse, IslandPlannerInfo },
  data() {
    return {
      cities: ["Fort Sterling", "Lymhurst", "Bridgewatch", "Martlock", "Thetford", "Caerleon", "Brecilien"],
      plotTypes: ["Farm", "Herb Garden", "Pasture"],
      items: [] as AlbionItem[],
      selectedItems: [] as Array<{ m: number, item: AlbionItem }>,
      lastProducts: [] as Array<{ m: number, item: AlbionItemRequirment }>,
      result: [] as Array<{ island: string, plotType: string, amount: number }>,
      total: [] as Array<{ island: string, amount: number }>
    }
  },
  methods: {
    add(item: AlbionItem) {
      this.selectedItems.push({ m: 1, item })
      this.updateResult()
    },
    remove(index: number) {
      this.selectedItems = this.selectedItems.filter((_, idx) => idx != index)
      this.updateResult()
    },
    updateResult() {
      this.lastProducts = []
      this.result = []
      this.total = []
      this.selectedItems.forEach(i => this.getLastProducts(i.m, i.item))
      this.setResult()
    },
    getLastProducts(m: number, itemReq: AlbionItem | AlbionItemRequirment) {
      itemReq.reqirements.forEach(i => this.getLastProducts(m, i))

      if (itemReq.reqirements.some(i => i.name.startsWith("T0"))) {
        const item = itemReq as AlbionItemRequirment
        this.lastProducts.push({ m, item })
      }
    },
    setResult() {
      console.clear()
      this.lastProducts.forEach((item, loopIndex) => {
        let city = ''
        let plotType = ''
        let plotMultiplyer = 0
        let amount = 0
        item.item.reqirements.forEach(i => {
          if (i.name.startsWith("T0")) {
            const name = i.name.replace("T0 ", "").replace("T0", "")
            if (this.cities.includes(name)) city = name
            if (this.plotTypes.includes(name)) {
              plotType = name
              plotMultiplyer = Math.ceil((i.amount * item.m) / 9)
              amount = i.amount
            }
          }
        })
        const index = this.result.findIndex(i => i.island == city && i.plotType == plotType)
        if (index == -1)
          this.result.push({ island: city, plotType, amount: plotMultiplyer })
        else this.result[index].amount += plotMultiplyer

        const totalIndex = this.total.findIndex(i => i.island == city)
        if (totalIndex == -1)
          this.total.push({ island: city, amount: plotMultiplyer })
        else this.total[totalIndex].amount += plotMultiplyer
        console.log(loopIndex, item.item.name, plotMultiplyer, amount, item.m)
      })

    }

  },
  mounted() {
    doGet("https://albitools.mehmetuysal.dev/api/albion/").then(async res => {
      this.items = (await res.json()).data
    })
  }
}
</script>
