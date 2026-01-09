<template>

  <div class="w-full max-w-full prose">
    <h2>How to Use Guide</h2>

    <h3>🏝️ Welcome to the Albion Island Planner!</h3>

    <p>The **Albion Island Planner** is a tool designed to calculate the most efficient plot (building)
      distribution on your private island for a selected potion or food, by maximizing the city's crafting bonus
      and respecting the 16-building plot limit.</p>

    <hr>

    <h3>Step-by-Step Usage</h3>

    <ol>
      <li>
        <strong>Select Your Production Item:</strong>
        <p>Select the item you intend to craft from the list (e.g., Invisible Potion).</p>
        <p>The tool will automatically display the city island that provides the crafting bonus for this item
          (Bonus City).</p>
      </li>
      <li>
        <strong>Set the Efficiency Multiplier:</strong>
        <p>This multiplier determines how much more plot space you wish to dedicate to the production of the
          item's raw materials, relative to the base requirement.</p>
        <p><strong>Example:</strong> If you set the multiplier to 3, the tool calculates a building combination
          that dedicates 3 times more plot space to the required raw materials. This allows for a higher daily
          raw material yield.</p>
      </li>
      <li>
        <strong>Calculate Island Bonuses and Building Requirements:</strong>
        <p>Once the multiplier is set, the tool calculates the requirements based on the raw material ratios
          needed for your chosen item.</p>

        <p><strong>The Result:</strong> Your tool will display the following key information:</p>
        <ul>
          <li><strong>Bonus City (Island):</strong> The city that provides the crafting bonus.</li>
          <li><strong>Required Optimal Building Distribution (Within the 16-Plot Limit):</strong>
            <ul>
              <li>The number of Herb Gardens.</li>
              <li>The number of Pastures / Farms (if required for ingredients).</li>
              <li>The number of Crafting Stations (Alchemist's Lab / Cook Station).</li>
            </ul>
          </li>
        </ul>
      </li>
      <li>
        <strong>Implement Your Plan:</strong>
        <p>Construct the tool's recommended building combination on your bonus city island to maximize the
          efficiency of both your raw material farming and final product crafting!</p>
      </li>
    </ol>
  </div>
</template>
