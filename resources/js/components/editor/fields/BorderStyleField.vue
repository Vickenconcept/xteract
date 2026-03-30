<template>
    <div>
        <label for="borderType" class="block w-full text-sm font-medium leading-6 text-gray-900">Border Type</label>
        <select v-model="borderStyle" class="block w-full mt-2 rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:max-w-xs sm:text-sm sm:leading-6">
            <option value="none">None</option>
            <option value="dashed">Dashed</option>
            <option value="dotted">Dotted</option>
            <option value="solid">Solid</option>
        </select>
    </div>
</template>

<script setup>

let borderStyle = defineModel()

</script>

<style>

</style>