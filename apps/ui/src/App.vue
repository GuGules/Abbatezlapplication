<script setup lang="ts">
import { useToast } from 'primevue';
import AbattezLaCitadelleButton from './components/AbattezLaCitadelleButton.vue';
import Toast from 'primevue/toast';

const toaster = useToast();

async function showCounter(){
  const apiHost = import.meta.env.VITE_API ?? "http://localhost:3000";
  const counterRes = await fetch(`${apiHost}/pushButton`);

  const counter = (await counterRes.json()).counter ?? 0

  toaster.add({summary: "Félicitations !", detail: `Vous êtes officiellement l'abatteur de citadelle n°${counter}`, severity: "success"})
}

</script>

<template>
  <div class="ouaisCestMichel">
    <AbattezLaCitadelleButton v-on:button-pushed="showCounter"></AbattezLaCitadelleButton>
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

</style>