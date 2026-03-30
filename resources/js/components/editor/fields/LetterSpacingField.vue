<template>
    <div class="flex gap-2">
        <label for="letterSpacing" class="block w-full text-sm font-medium leading-6 text-gray-900 pt-3">Letter Spacing</label>
        <input v-model="letterSpacing" 
        type="number"
        class="mt-2 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:text-sm sm:leading-6"/>
    </div>
</template>

<script setup>
let letterSpacing = defineModel()
</script>

<style>

</style>