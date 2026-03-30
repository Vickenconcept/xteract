<template>
    <div class="flex gap-2 block mb-4 px-2.5 py-4 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
        <label for="audio-message-toggle" class="block w-full text-sm font-medium leading-6 text-gray-900">Audio Message</label>
        <label class="inline-flex items-center cursor-pointer">
            <input type="checkbox" id="audio-message-toggle" value="" class="sr-only peer" @change="toogleField" checked>
            <div class="relative w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-indigo-300 dark:peer-focus:ring-indigo-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:w-5 after:h-5 after:transition-all dark:border-gray-600 peer-checked:bg-[#ED7FB5]"></div>
            <span class="ms-3 text-sm font-medium text-gray-900 dark:text-gray-300"></span>
        </label>
    </div>
</template>

<script setup>
const emit = defineEmits(['updateField'])

function toogleField(e){
    emit('updateField', {
        state: e.target.checked,
        data_name: 'audio'
    })
}
</script>

<style>

</style>