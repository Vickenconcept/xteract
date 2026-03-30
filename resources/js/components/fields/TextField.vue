<template>
    <div class="mb-3">
        <label :for="'text_field-'+label.replace(' ','-')" class="block text-sm font-medium leading-6 text-gray-900">{{ label }}</label>
        <input type="text" v-model="text" :id="'text_field-'+label.replace(' ','-')" class="text_field mt-2 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:text-sm sm:leading-6" :placeholder="placeholder" />
    </div>
</template>

<script setup>
const props = defineProps({
    label: String,
    placeholder: String
})

let text = defineModel()
</script>

<style>

</style>