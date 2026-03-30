<template>
    <div>
        <label for="redirect-flow" class="block w-full text-sm font-medium leading-6 text-gray-900">{{label}}</label>
        <select v-model="flow" class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:max-w-xs sm:text-sm sm:leading-6">
            <option selected disabled value="">Choose a interface</option>
            <option value>Do not redirect</option>
        </select>
    </div>
</template>

<script setup>
const props = defineProps({
    label: String
})

let flow = defineModel()
</script>

<style>

</style>