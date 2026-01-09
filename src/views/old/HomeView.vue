<template>
  <div class="flex gap-2 flex-wrap p-4">
    <div class="tooltip tooltip-bottom" data-tip="In development">
      <router-link class="btn" :to="{ name: 'IslandView' }">Island Manager</router-link>
    </div>

    <div class="tooltip tooltip-bottom" data-tip="In development">
      <router-link class="btn" :to="{ name: 'SellView' }">Sell Price Calculator</router-link>
    </div>

    <div class="tooltip tooltip-bottom" data-tip="In development">
      <router-link class="btn" :to="{ name: 'IslandPlanner' }">Island Planner</router-link>
    </div>

    <div class="tooltip tooltip-bottom">
      <router-link class="btn" :to="{ name: 'ProfitView' }">Proft Tracker</router-link>
    </div>
    <div class="tooltip tooltip-bottom">
      <router-link class="btn" :to="{ name: 'ContactView' }">Contact</router-link>
    </div>
  </div>
</template>

<script lang="ts">
export default {

}
</script>
