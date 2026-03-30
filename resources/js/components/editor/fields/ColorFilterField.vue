<template>
    <div>
        <label for="colorFilter" class="block w-full text-sm font-medium leading-6 text-gray-900">Color Filter</label>
        <select v-model="model" class="block w-full mt-2 rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:max-w-xs sm:text-sm sm:leading-6">
            <option value="none">Normal</option>
            <option value="brightness(2)">Brighten</option>
            <option value="contrast(0.5)">Contrast</option>
            <option value="grayscale(1)">Grayscale</option>
            <option value="hue-rotate(45deg)">Huerotate</option>
            <option value="invert(1)">Invert</option>
            <option value="opacity(0.5)">Opacity</option>
            <option value="saturate(3)">Saturate</option>
            <option value="sepia(1)">Sepia</option>
            <option value="blur(1px)">Blur</option>
        </select>
    </div>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
    colorFilter: String
})
const emit = defineEmits(['updateField'])

let model = ref(props.colorFilter)

watch(model, (newVal, oldVal) => {
    emit('updateField', newVal)
})
</script>

<style>

</style>