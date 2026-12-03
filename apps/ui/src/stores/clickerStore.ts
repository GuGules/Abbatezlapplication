import { defineStore } from "pinia";
import { ref } from "vue";

export const useClickerStore = defineStore("clickerStore",() => {
    
    const counter = ref<number>(0);

    function save(){
        localStorage.setItem("abbatezlestorage", JSON.stringify({counter: counter.value}))
    }

    function load(){
        const counterStorage = localStorage.getItem("abbatezlestorage");

        if (counterStorage){
            counter.value = JSON.parse(counterStorage).counter ?? 0
        }
    }

    function increment(){
        counter.value++;

        save()
    }

    return {
        counter,
        save,
        load,
        increment
    }

})