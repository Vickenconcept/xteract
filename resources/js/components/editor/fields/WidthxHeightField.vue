<template>
    <div>
        <label for="wxh" class="block w-full text-sm font-medium leading-6 text-gray-900">Width & Height</label>
        <div class="flex gap-2">
            <input v-model="model.width" 
            type="number"
            class="editor_width_field mt-2 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:text-sm sm:leading-6"/>
            <input v-model="model.height" 
            type="number"
            class="editor_height_field mt-2 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:text-sm sm:leading-6"/>
        </div>
    </div>
</template>

<script setup>
import { reactive, watch } from 'vue';

const props = defineProps({
    blockType: String
})
const emit = defineEmits(['updateModel'])

let model = reactive({
    width: 150,
    height: 150,
})

watch(() => model.width, (newVal, oldVal) => {
    emit('updateModel', {
        item: `${newVal}px`,
        type: 'style',
        name: 'width',
    })
})

watch(() => model.height, (newVal, oldVal) => {
    emit('updateModel', {
        item: `${newVal}px`,
        type: 'style',
        name: 'height',
    })
})
</script>

<style>

</style>