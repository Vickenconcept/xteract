<template>
    <div>
        <label for="objectFitting" class="block w-full text-sm font-medium leading-6 text-gray-900">Object Fitting</label>
        <select v-model="model" class="block w-full mt-2 rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:max-w-xs sm:text-sm sm:leading-6">
            <option value="none">Normal</option>
            <option value="contain">Contain</option>
            <option value="cover">Cover</option>
            <option value="fill">Fill</option>
        </select>
    </div>
</template>

<script setup>
const model = defineModel()
</script>

<style>

</style>