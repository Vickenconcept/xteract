<template>
    <div>
        <select v-model="listType" class="i_list_type block w-full mt-2 rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:max-w-xs sm:text-sm sm:leading-6">
            <option value="">List type</option>
            <option value="0">A, B, C, ...</option>
            <option value="1">I, II, III, ...</option>
            <option value="2">i, ii, iii, ...</option>
            <option value="3">1, 2, 3 ...</option>
            <option value="4">⭐, ⭐, ⭐, ...</option>
        </select>
    </div>
</template>

<script setup>
let listType = defineModel()
</script>

<style>

</style>