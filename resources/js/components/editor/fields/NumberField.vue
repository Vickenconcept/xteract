<template>
    <div class="mb-3">
        <label :for="'editor_number_field-'+label.replace(' ','')" class="block text-sm font-medium leading-6 text-gray-900">{{ label }}</label>
        <input type="number" v-model="text" :id="'editor_number_field-'+label.replace(' ','')" class="editor_number_field mt-2 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:text-sm sm:leading-6" />
    </div>
</template>

<script setup>
const props = defineProps({
    label: String
})

let text = defineModel()
</script>

<style>

</style>