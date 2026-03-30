<template>
    <div>
        <label for="innerSpacing" class="block w-full text-sm font-medium leading-6 text-gray-900">Inner Spacing</label>
        <div class="flex gap-2">
            <input
            v-model="model.paddingTop"
            type="number"
            class="editor_innerspace_top_field mt-2 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:text-sm sm:leading-6"/>
            <input 
            v-model="model.paddingRight"
            type="number"
            class="editor_innerspace_right_field mt-2 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:text-sm sm:leading-6"/>
            <input
            v-model="model.paddingBottom"
            type="number"
            class="editor_innerspace_bottom_field mt-2 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:text-sm sm:leading-6"/>
            <input 
            v-model="model.paddingLeft"
            type="number"
            class="editor_innerspace_left_field mt-2 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:text-sm sm:leading-6"/>
        </div>
    </div>
</template>

<script setup>
import { reactive, watch } from 'vue';

const emit = defineEmits(['updateModel'])

let model = reactive({
    paddingTop: 0, 
    paddingRight: 0, 
    paddingBottom: 0, 
    paddingLeft: 0
})

watch(() => model.paddingTop, (newVal, oldVal) => {
    emit('updateModel', {
        item: `${newVal}px`,
        type: 'style',
        name: 'padding-top',
    })
})
watch(() => model.paddingRight, (newVal, oldVal) => {
    emit('updateModel', {
        item: `${newVal}px`,
        type: 'style',
        name: 'padding-right',
    })
})
watch(() => model.paddingBottom, (newVal, oldVal) => {
    emit('updateModel', {
        item: `${newVal}px`,
        type: 'style',
        name: 'padding-bottom',
    })
})
watch(() => model.paddingLeft, (newVal, oldVal) => {
    emit('updateModel', {
        item: `${newVal}px`,
        type: 'style',
        name: 'padding-left',
    })
})
</script>

<style>

</style>