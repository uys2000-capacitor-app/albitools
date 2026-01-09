<template>
  <div class="flex flex-wrap justify-center gap-4 p-4">
    <TheCard view-name="IslandTimerView" label="Island Timer" src="/images/home/timer.png" />
    <TheCard view-name="CostView" label="Cost Calculator" src="/images/home/cost.png" />
    <TheCard view-name="IslandTimerView" label="Craft Planner" src="/images/home/craft.png" />
    <TheCard view-name="IslandTimerView" label="Island Planner" src="/images/home/planner.png" />
    <TheCard view-name="IslandTimerView" label="Market Calculator" src="/images/home/market.png" />
    <TheCard view-name="IslandTimerView" label="Economy Tracker" src="/images/home/economy.png" />
    <TheCard view-name="ItemsView" label="Items" src="/images/home/items.png" />
    <TheCard view-name="ContactView" label="Contact" src="/images/home/contact.png" />
    <TheCard view-name="UserView" label="Settings" src="/images/home/profile.png" />
  </div>
</template>

<script lang="ts">
import { defineAsyncComponent } from 'vue';

export default {
  components: {
    TheCard: defineAsyncComponent(() => import("@/components/common/TheCard.vue"))
  }
}

</script>
