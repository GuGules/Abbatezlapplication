<script setup lang="ts">
import { useToast } from 'primevue';
import AbattezLaCitadelleButton from './components/AbattezLaCitadelleButton.vue';
import Toast from 'primevue/toast';
import { useClickerStore } from './stores/clickerStore';
import { onBeforeMount } from 'vue';
import ClickCounter from './components/ClickCounter.vue';

const toaster = useToast();
const clickerStore = useClickerStore();

function updateCookieCounter(){
  clickerStore.increment();
}

async function showCounter(){
  const apiHost = import.meta.env.VITE_API ?? "http://localhost:3000";
  const counterRes = await fetch(`${apiHost}/pushButton`);

  updateCookieCounter();

  const counter = (await counterRes.json()).counter ?? 0

  toaster.add({summary: "Félicitations !", detail: `Vous êtes officiellement l'abatteur de citadelle n°${counter}`, severity: "success"})
}

onBeforeMount(() => {
  clickerStore.load();
})

</script>

<template>
  <div class="ouaisCestMichel">
    <AbattezLaCitadelleButton v-on:button-pushed="showCounter"></AbattezLaCitadelleButton>
  </div>
  <div class="ouaisCestPasMichel">
    <ClickCounter />
  </div>
  <Toast position="top-center"/>
</template>
<style>
.ouaisCestMichel{
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  position: absolute;
}

.ouaisCestPasMichel{
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: end;
  align-items: start;
  position: absolute;
  z-index: -1;
}


</style>