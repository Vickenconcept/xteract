<template>
    <div>
        <div class="flex gap-2 block mb-4 px-2.5 py-4 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
            <label for="dropShadow" class="block w-full text-sm font-medium leading-6 text-gray-900">Drop Shadow</label>
            <label class="inline-flex items-center cursor-pointer">
                <input type="checkbox" id="dropShadow" value="" class="sr-only peer" @change="toogleDropShadow" :checked="model.dropShadow">
                <div class="relative w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-indigo-300 dark:peer-focus:ring-indigo-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:w-5 after:h-5 after:transition-all dark:border-gray-600 peer-checked:bg-[#ED7FB5]"></div>
                <span class="ms-3 text-sm font-medium text-gray-900 dark:text-gray-300"></span>
            </label>
        </div>

        <div v-if="model.dropShadow" class="gap-2 block mb-4 px-2.5 py-4 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
            <label for="dropShadowColor" class="block w-full text-sm font-medium leading-6 text-gray-900">Drop Shadow Color</label>
            <div class="flex mt-2">
                <div @click="useDropShadowColor('style', 'filter', 'drop-shadow(2px 4px 6px #ffffff)')" class="default_pick_color rounded" style="background: #ffffff"></div>
                <div @click="useDropShadowColor('style', 'filter', 'drop-shadow(2px 4px 6px #9c27b0)')" class="default_pick_color rounded" style="background: #9c27b0"></div>
                <div @click="useDropShadowColor('style', 'filter', 'drop-shadow(2px 4px 6px #673ab7)')" class="default_pick_color rounded" style="background: #673ab7"></div>
                <div @click="useDropShadowColor('style', 'filter', 'drop-shadow(2px 4px 6px #3f51b5)')" class="default_pick_color rounded" style="background: #3f51b5"></div>
                <div @click="useDropShadowColor('style', 'filter', 'drop-shadow(2px 4px 6px #006aff)')" class="default_pick_color rounded" style="background: #006aff"></div>
                <div class="default_pick_color rounded p-0">
                    <input type="color" class="border-0 m-0 p-0 cursor-pointer w-[100%]" v-model="model.dropShadowColor"/>
                </div>
                <div @click="useDropShadowColor('style', 'filter', 'drop-shadow(2px 4px 6px transparent)')" title="Remove color" class="default_pick_color remove_color rounded">
                    <font-awesome-icon icon="fa-solid fa-xmark" class="text-lg text-gray-900" />
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
    dropShadow: Boolean,
    dropShadowColor: String
})
const emit = defineEmits(['updateField'])

let model = ref({
    dropShadow: props.dropShadow,
    dropShadowColor: props.dropShadowColor,
})

watch(model, (newVal, oldVal) => {
    emit('updateField', {
        name: 'style',
        colorName: 'filter',
        dropShadow: newVal.dropShadow,
        dropShadowColor: `drop-shadow(2px 4px 6px ${newVal.dropShadowColor})`
    })
},{deep: true})

function toogleDropShadow(e){
    model.value.dropShadow = e.target.checked
}

function useDropShadowColor(name, colorName, colorCode) {
    emit('updateField', {
        name: name, 
        colorName: colorName,
        dropShadow: model.value.dropShadow,
        dropShadowColor: colorCode
    })
}
</script>

<style>

</style>