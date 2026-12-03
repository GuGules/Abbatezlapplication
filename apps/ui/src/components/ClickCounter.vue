<script setup lang="ts">
import { useClickerStore } from "../stores/clickerStore";

const clickerStore = useClickerStore();
</script>
<template>
  <div>
    <span class="abattezlecounter">
      {{ clickerStore.counter }}
    </span>
  </div>
</template>
<style lang="css">
@import url("https://fonts.googleapis.com/css2?family=Nabla&display=swap");

.abattezlecounter {
  color: white;
  font-family: "Nabla", system-ui;
  font-optical-sizing: auto;
  font-size: 120px;
  font-style: normal;
  z-index: 1000; 
}
</style>
