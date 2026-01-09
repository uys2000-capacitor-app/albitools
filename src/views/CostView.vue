<template>
  <div class="w-full flex flex-col p-8">
    <fieldset class="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4 flex flex-col gap-4">
      <legend class="fieldset-legend">Cost Calculator</legend>
      <label class="floating-label">
        <span>Costs</span>
        <input type="text" placeholder="Costs (ex: 1.23 12.3 123)" class="input w-full max-w-full" v-model="costs"
          @keyup="updateCost" />
      </label>
      <label class="floating-label">
        <span>Quantity produced</span>
        <input type="number" placeholder="Quantity produced" class="input w-full max-w-full"
          v-model.number="quantity" />
      </label>
      <label class="floating-label">
        <span>Name</span>
        <input type="text" placeholder="Name For Save" class="input w-full max-w-full" />
      </label>
      <button class="btn btn-neutral">Save</button>
    </fieldset>
    <fieldset class="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4 flex flex-col gap-4">
      <legend class="fieldset-legend">Cost Calculation Result</legend>
      <label class="floating-label">
        <span>Total Cost</span>
        <div class="input input-md">{{ cost.toLocaleString('en-EN') }}</div>
      </label>
      <label class="floating-label">
        <span>Per Item Costs</span>
        <div class="input input-md">{{ perItemCost }}</div>
      </label>
    </fieldset>
  </div>
</template>
<script lang="ts">
export default {
  data() {
    return {
      costs: "",
      cost: 0,
      quantity: 1
    }
  },
  methods: {
    updateCost() {
      const costs = this.costs.replace(/\,/g, "").split(" ").map(c => parseFloat(c)).filter(c => !isNaN(c))
      this.cost = costs.reduce((partialSum, a) => partialSum + a, 0);
    }
  },
  computed: {
    perItemCost() {
      const quantity = this.quantity == 0 ? 1 : this.quantity
      return (this.cost / quantity).toFixed(2).toLocaleString()
    }
  }
}
</script>
