<template>
  <div class="prose">
    <h2>💡 Island Timer: A Quick Explanation</h2>
    <p>Welcome to the <strong>Island Timer</strong>! This tool is designed specifically for Albion Online players to
      help you manage the long-term production cycles on your private island's farming and production plots.</p>
    <p>No more guessing when your crops, herbs, or animals will be ready!</p>

    <h3>🎯 What This Tool Does</h3>
    <p>The Island Timer allows you to create scheduled reminders to help you:</p>
    <ol>
      <li><strong>Track Plot Cycles:</strong> Keep an eye on the 22-hour (or custom) grow/feed cycles for your plots.
      </li>
      <li><strong>Calculate Resource Needs:</strong> Automatically calculate the total amount of input resources (seeds,
        offspring, materials) you need based on how many plots you have.</li>
    </ol>

    <h3>📜 How to Use It</h3>
    <p>The application is split into three main sections, organized by the collapsible menus:</p>

    <h4>1. Active Timers (Your Dashboard)</h4>
    <p>This is your main dashboard.</p>
    <ul>
      <li><strong>List View:</strong> See all your running timers at a glance.</li>
      <li><strong>Total Required:</strong> The timer display shows you this crucial calculation: ( Plot Count ) x (
        Input Required per Plot ) = Total Input Needed</li>
      <li><strong>Reorder:</strong> Use the <strong>Up ($\uparrow$)</strong> and <strong>Down ($\downarrow$)</strong>
        arrows next to a timer to change its position on your list.</li>
      <li><strong>Start / Remove:</strong> Use the buttons at the bottom of each timer to start the countdown or remove
        the timer from your list.</li>
    </ul>

    <h4>2. Island Timer (Recommended)</h4>
    <p>Use this section to set up timers for <strong>standard</strong> island plots: <strong>Farm</strong>, <strong>Herb
        Garden</strong>, <strong>Pasture</strong>, <strong>Kennel</strong>, and <strong>Laborers</strong>.</p>
    <ol>
      <li><strong>City:</strong> Select the city where your island is located (this is for visual reference).</li>
      <li><strong>Plot Type:</strong> Select the type of plot (e.g., Farm).</li>
      <li><strong>Plot Resource:</strong> Select the specific seed or offspring (e.g., Carrot Seed). The list
        automatically updates based on your <strong>Plot Type</strong>.</li>
      <li><strong>Plot Count:</strong> Enter how many of this <em>type</em> of plot you have.</li>
      <li><strong>Add:</strong> Creates a new timer with the correct required input amount automatically calculated
        (e.g., <strong>9</strong> seeds/plot for a Farm, <strong>81</strong> offspring/plot for a Pasture).</li>
    </ol>

    <h4>3. Custom Timer (For Advanced Use)</h4>
    <p>If you need to track something unusual or set a specific multiplier, use this form.</p>
    <ul>
      <li><strong>Custom Multiplier:</strong> You manually enter the <strong>Plot Count Multiplier</strong> (the "Input
        Required per Plot").</li>
      <li><strong>Example Use:</strong> If you need a reminder for an activity that requires <strong>5</strong> items
        per run, you would enter <strong>5</strong> as the Plot Count Multiplier.</li>
    </ul>
  </div>
</template>
