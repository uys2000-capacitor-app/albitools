<template>
  <div class="flex flex-col ">
    <div class="flex m-auto p-4 gap-4">
      <form @submit.prevent="submit" class="p-4">
        <label class="label">
          <input type="checkbox" v-model="isPremium" class="checkbox" />
          With Premium
        </label>
        <fieldset class="fieldset">
          <legend class="fieldset-legend">Cost</legend>
          <input type="text" class="input" v-model.number="cost" />
        </fieldset>
        <fieldset class="fieldset">
          <legend class="fieldset-legend">Desire Profit</legend>
          <input type="text" class="input" v-model.number="profit" />
        </fieldset>
      </form>
      <div class="flex flex-col gap-8">
        <div>
          Result:
        </div>
        <div class="grid grid-cols-2 gap-1" style="column-gap: 1rem;">
          <span>Set Price:</span><span>{{ f(result.sellPrice) }}</span>
          <span>Paid Tax:</span><span>{{ f(result.sellTax) }}</span>
          <span>Paid Setup Fee:</span><span>{{ f(result.sellFee) }}</span>
          <span>On Sell Income:</span><span>{{ f(result.sellIncome) }}</span>
          <span>On Sell Income Without Setup Fee:</span><span>{{ f(result.sellIncomeWithoutFee) }}</span>
        </div>
      </div>
    </div>
    <DCollapse>
      <template #title>
        How to Use the Calculator
      </template>
      <template #content>
        <p>
          You only need two simple pieces of information to use the function:
        </p>
        <ul>
          <li>Cost: The amount you spent to craft or acquire your item. (e.g., 50)</li>
          <li>Desired Profit: The exact net amount you want to pocket from this sale. (e.g., 20)</li>
        </ul>
        <p>
          The calculator will use these values to directly provide you with the requiredListingPrice result.
        </p>
      </template>
    </DCollapse>

    <DCollapse>
      <template #title>
        How Does it Work?
      </template>
      <template #content>
        <p>
          This calculator reverses the standard selling logic. Normally, you list an item, pay fees/taxes, and see your
          profit afterward. This tool works backward to guarantee the Net Profit you desire.
        </p>
        <p>
          The function incorporates the three essential deductions on the Albion market into a single formula:
        </p>
        <ol>
          <li>Cost: Your expense for crafting or acquiring the item.</li>
          <li>Setup Fee (Listing Fee): The 2.5% tax paid upfront upon listing the item.</li>
          <li>Transaction Tax (Sale Fee): The 4% or 8% tax deducted from the final sale price when the item sells.</li>
        </ol>
        <p>
          By balancing these three elements, the calculator provides you with the answer: "To achieve this profit, you
          must list your item at a minimum of this price."
        </p>
      </template>
    </DCollapse>

    <DCollapse>
      <template #title>
        Why is This Calculation Important for Albion Traders?
      </template>
      <template #content>
        <p>
          This calculation eliminates speculation and solidifies your profit margins.
        </p>
        <p>
          The function incorporates the three essential deductions on the Albion market into a single formula:
        </p>
        <ul>
          <li>Guaranteed Net Profit: Instead of dealing with estimated profits, you know exactly how much you will gain
            from every sale. The risk of incurring a loss is eliminated.</li>
          <li>Competitive Pricing Advantage: You quickly find your lowest profitable selling point by accounting for not
            only the cost but also all taxes and your desired profit. This allows you to compete with rivals more
            accurately and profitably.</li>
          <li>Time Saving: You get the precise listing price instantly instead of manually calculating complex
            mathematical formulas.</li>
        </ul>
      </template>
    </DCollapse>
  </div>
</template>
<script lang="ts">
import DCollapse from "@/components/common/DCollapse.vue";
import { calculateListingPrice } from "@/services/albion/sellPriceCalculator"
import { getPrefenceObject, setPrefence } from "@/services/capacitor/preferences";
export default {
  components: {
    DCollapse
  },
  data() {
    return {
      isPremium: true,
      cost: 0,
      profit: 0,
      result: {
        sellPrice: 0,
        sellFee: 0,
        sellTax: 0,
        sellIncome: 0,
        sellIncomeWithoutFee: 0,
      }
    }
  },
  methods: {
    submit() {
      this.result = calculateListingPrice(this.cost, this.profit, this.isPremium)
    },
    f(n: number) {
      const formatter = new Intl.NumberFormat("tr-TR");
      const formattedNumber = formatter.format(n);
      return formattedNumber
    },
    async loadIsPremium() {
      const value = await getPrefenceObject<boolean>("isPremium")
      if (value != undefined) this.isPremium = value
    },
    async loadCost() {
      const value = await getPrefenceObject<number>("cost")
      if (value != undefined) this.cost = value
    },
    async loadProfit() {
      const value = await getPrefenceObject<number>("profit")
      if (value != undefined) this.profit = value
    }
  },
  watch: {
    isPremium() {
      setPrefence("isPremium", `${this.isPremium}`)
      this.result = calculateListingPrice(this.cost, this.profit, this.isPremium)
    },
    cost() {
      setPrefence("cost", `${this.cost}`)
      this.result = calculateListingPrice(this.cost, this.profit, this.isPremium)
    },
    profit() {
      setPrefence("profit", `${this.profit}`)
      this.result = calculateListingPrice(this.cost, this.profit, this.isPremium)
    }
  },
  async mounted() {
    Promise.all([this.loadIsPremium(), this.loadCost(), this.loadProfit()])
    this.result = calculateListingPrice(this.cost, this.profit, this.isPremium)
  }
}
</script>
