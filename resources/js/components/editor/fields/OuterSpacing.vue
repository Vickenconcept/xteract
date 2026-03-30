<template>
    <div>
        <label for="outerSpacing" class="block w-full text-sm font-medium leading-6 text-gray-900">Outer Spacing</label>
        <div class="flex gap-2">
            <input
            v-model="model.marginTop"
            type="number"
            class="editor_outerspace_top_field mt-2 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:text-sm sm:leading-6"/>
            <input 
            v-model="model.marginRight"
            type="number"
            class="editor_outerspace_right_field mt-2 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:text-sm sm:leading-6"/>
            <input
            v-model="model.marginBottom"
            type="number"
            class="editor_outerspace_bottom_field mt-2 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:text-sm sm:leading-6"/>
            <input 
            v-model="model.marginLeft"
            type="number"
            class="editor_outerspace_left_field mt-2 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:text-sm sm:leading-6"/>
        </div>
    </div>
</template>

<script setup>
import { reactive, watch } from 'vue';

const emit = defineEmits(['updateModel'])

let model = reactive({
    marginTop: 0, 
    marginRight: 0, 
    marginBottom: 0, 
    marginLeft: 0
})

watch(model, (newVal, oldVal) => {
    emit('updateModel', newVal)
},{deep: true})

watch(() => model.marginTop, (newVal, oldVal) => {
    emit('updateModel', {
        item: `${newVal}px`,
        type: 'style',
        name: 'margin-top',
    })
})
watch(() => model.marginRight, (newVal, oldVal) => {
    emit('updateModel', {
        item: `${newVal}px`,
        type: 'style',
        name: 'margin-right',
    })
})
watch(() => model.marginBottom, (newVal, oldVal) => {
    emit('updateModel', {
        item: `${newVal}px`,
        type: 'style',
        name: 'margin-bottom',
    })
})
watch(() => model.marginLeft, (newVal, oldVal) => {
    emit('updateModel', {
        item: `${newVal}px`,
        type: 'style',
        name: 'margin-left',
    })
})
</script>

<style>

</style>