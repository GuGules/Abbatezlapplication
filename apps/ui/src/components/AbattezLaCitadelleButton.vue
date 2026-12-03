<script setup lang="ts">

const emits = defineEmits(["buttonPushed"]);

async function abbattezLaCitadelle() {
  emits("buttonPushed")
  const audio = new Audio("/abattttttttttteeezzzzzz.mp3");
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
