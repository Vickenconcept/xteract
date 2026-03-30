<template>
    <div>
        <label for="borderColor" class="block text-sm font-medium leading-6 text-gray-900">Border Color</label>
        <div class="flex mt-2">
            <div @click="useBorderColor('style', 'border-color', '#ffffff')" class="default_pick_color rounded" style="background: #ffffff"></div>
            <div @click="useBorderColor('style', 'border-color', '#9c27b0')" class="default_pick_color rounded" style="background: #9c27b0"></div>
            <div @click="useBorderColor('style', 'border-color', '#673ab7')" class="default_pick_color rounded" style="background: #673ab7"></div>
            <div @click="useBorderColor('style', 'border-color', '#3f51b5')" class="default_pick_color rounded" style="background: #3f51b5"></div>
            <div @click="useBorderColor('style', 'border-color', '#006aff')" class="default_pick_color rounded" style="background: #006aff"></div>
            <div class="default_pick_color rounded p-0">
                <input type="color" class="border-0 m-0 p-0 cursor-pointer w-[100%]" v-model="bgColor"/>
            </div>
            <div @click="useBorderColor('style', 'border-color', 'transparent')" title="Remove color" class="default_pick_color remove_color rounded">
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
        colorName: 'border-color',
        colorCode: newVal
    })
})

function useBorderColor (name, colorName, colorCode) {
    emit('updateField', {
        name: name, 
        colorName: colorName,
        colorCode: colorCode
    })
}
</script>

<style>

</style>