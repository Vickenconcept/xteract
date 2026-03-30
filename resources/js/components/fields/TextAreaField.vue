<template>
    <div class="mb-3">
        <label :for="'textarea_field-'+label.replace(' ','-')" class="block text-sm font-medium leading-6 text-gray-900">{{ label }}</label>
        
        <textarea :id="'textarea_field-'+label.replace(' ','-')" rows="3" v-model="textareaModel" class="block w-full mt-2 rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-0 focus:-outline-offset-0 focus:outline-pink-300 focus:ring-pink-300 sm:text-sm/6" :placeholder="placeholder" />
    </div>
</template>

<script setup>
const props = defineProps({
    label: String,
    placeholder: String
})

const textareaModel = defineModel()
</script>

<style>

</style>