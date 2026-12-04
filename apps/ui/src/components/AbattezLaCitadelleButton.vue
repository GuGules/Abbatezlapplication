<script setup lang="ts">
import { useClickerStore } from '../stores/clickerStore';


const emits = defineEmits(["buttonPushed"]);

async function abbattezLaCitadelle() {
  emits("buttonPushed")

  const audioURI = ((useClickerStore().counter + 1) % 1000 == 0)? "/RaphaelGluscksmannnnnnnnnnnnnn.mp3" : "/abattttttttttteeezzzzzz.mp3"

  const audio = new Audio(audioURI);
  let playing = false;
  if (!playing) {
    playing = true;
    await audio.play();
    playing = false;
  }
}

</script>
<template>
  <button class="abattezLeBouton" v-on:click="abbattezLaCitadelle">
    <img alt="Logo trop stylé de la france insoumise" src="/lfi.png" class="lfi-logo"/>
  </button>
</template>

<style>
.abattezLeBouton {
  width: 12rem;
  height: 12rem;
  border-radius: 100%;
  background-color: red;
  border: 10px solid #e6e6ea;
}

.lfi-logo {
    width: 9rem;
    height: 9rem;
}
</style>
