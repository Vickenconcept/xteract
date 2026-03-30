<template>
    <div>
        <select v-model="selectmodel" class="block w-full mt-2 rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:max-w-xs sm:text-sm sm:leading-6">
            <option v-for="(item, i) in options" :key="i" :value="item.value">{{ item.label }}</option>
        </select>
    </div>
</template>

<script setup>
const props = defineProps({
    options: Array
})

let selectmodel = defineModel()

</script>

<style>

</style>