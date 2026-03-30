<template>
    <div class="mb-4">
        <label for="header-title-field" class="block text-sm font-medium leading-6 text-gray-900">Header Title</label>
        <input type="text" v-model="headerTitle" class="header_title_field mt-2 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:text-sm sm:leading-6" />
    </div>
</template>

<script setup>
let headerTitle = defineModel()
</script>

<style>

</style>