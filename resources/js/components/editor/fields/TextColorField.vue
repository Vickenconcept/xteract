<template>
    <div>
        <label for="textColor" class="block text-sm font-medium leading-6 text-gray-900">Text Color</label>
        <div class="flex mt-2">
            <div @click="useTextColor('style', 'color', '#ffffff')" class="default_pick_color rounded" style="background: #ffffff"></div>
            <div @click="useTextColor('style', 'color', '#9c27b0')" class="default_pick_color rounded" style="background: #9c27b0"></div>
            <div @click="useTextColor('style', 'color', '#673ab7')" class="default_pick_color rounded" style="background: #673ab7"></div>
            <div @click="useTextColor('style', 'color', '#3f51b5')" class="default_pick_color rounded" style="background: #3f51b5"></div>
            <div @click="useTextColor('style', 'color', '#006aff')" class="default_pick_color rounded" style="background: #006aff"></div>
            <div class="default_pick_color rounded p-0">
                <input type="color" class="border-0 m-0 p-0 cursor-pointer w-[100%]" v-model="textColor"/>
            </div>
            <div @click="useTextColor('style', 'color', 'transparent')" title="Remove color" class="default_pick_color remove_color rounded">
                <font-awesome-icon icon="fa-solid fa-xmark" class="text-lg text-gray-900" />
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, watch } from 'vue'

let textColor = ref('')
const emit = defineEmits(['updateField'])

watch(textColor, (newVal, oldVal) => {
    emit('updateField', {
        name: 'style', 
        colorName: 'color',
        colorCode: newVal
    })
})

function useTextColor (name, colorName, colorCode) {
    emit('updateField', {
        name: name, 
        colorName: colorName,
        colorCode: colorCode
    })
}
</script>

<style>

</style>