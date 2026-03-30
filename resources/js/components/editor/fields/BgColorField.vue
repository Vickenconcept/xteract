<template>
    <div>
        <label for="bgColor" class="block text-sm font-medium leading-6 text-gray-900">Background Color</label>
        <div class="flex mt-2">
            <div @click="useBgColor('style', 'background-color', '#ffffff')" class="default_pick_color rounded" style="background: #ffffff"></div>
            <div @click="useBgColor('style', 'background-color', '#e91e63')" class="default_pick_color rounded" style="background: #e91e63"></div>
            <div @click="useBgColor('style', 'background-color', '#ff9800')" class="default_pick_color rounded" style="background: #ff9800"></div>
            <div @click="useBgColor('style', 'background-color', '#ff5722')" class="default_pick_color rounded" style="background: #ff5722"></div>
            <div @click="useBgColor('style', 'background-color', '#006aff')" class="default_pick_color rounded" style="background: #006aff"></div>
            <div class="default_pick_color rounded p-0">
                <input type="color" class="border-0 m-0 p-0 cursor-pointer w-[100%]" v-model="bgColor"/>
            </div>
            <div @click="useBgColor('style', 'background-color', 'transparent')" title="Remove color" class="default_pick_color remove_color rounded">
                <font-awesome-icon icon="fa-solid fa-xmark" class="text-lg text-gray-900" />
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, watch } from 'vue'

let bgColor = ref('')
const emit = defineEmits(['updateField'])

watch(bgColor, (newVal, oldVal) => {
    emit('updateField', {
        name: 'style', 
        colorName: 'background-color',
        colorCode: newVal
    })
})

function useBgColor (name, colorName, colorCode) {
    emit('updateField', {
        name: name, 
        colorName: colorName,
        colorCode: colorCode
    })
}
</script>

<style>

</style>