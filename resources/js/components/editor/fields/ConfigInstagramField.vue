<template>
    <div class="block mb-4 px-2.5 py-4 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
        <div class="flex gap-2 mb-3">
            <label for="instagram-toggle" class="block w-full text-sm font-medium leading-6 text-gray-900">Configure Instagram</label>
            <label class="inline-flex items-center cursor-pointer">
                <input type="checkbox" id="instagram-toggle" value="" class="sr-only peer" @change="toggleField" checked>
                <div class="relative w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-indigo-300 dark:peer-focus:ring-indigo-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:w-5 after:h-5 after:transition-all dark:border-gray-600 peer-checked:bg-[#ED7FB5]"></div>
                <span class="ms-3 text-sm font-medium text-gray-900 dark:text-gray-300"></span>
            </label>
        </div>
        <input type="url" v-model="model.accountlink" class="instagram_link_field mt-2 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:text-sm sm:leading-6" placeholder="Instagram account link">
    </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import debounce from 'lodash.debounce';

const emit = defineEmits(['updateField'])

let model = ref({
    accountlink: '',
    state: true,
    data_name: 'instagram'
})

watch(() => model.value.accountlink, debounce((newVal, oldVal) => {
    emit('updateField', model.value)
}),500)

function toggleField(e){
    model.value.state = e.target.checked
    emit('updateField', model.value)
}
</script>

<style>

</style>