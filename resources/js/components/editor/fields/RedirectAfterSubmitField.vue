<template>
    <div class="block mb-3 px-2.5 py-4 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
        <label for="redirect-submit" class="block w-full text-sm font-medium leading-6 text-gray-900">
            Redirect After Submit
        </label>
        <input type="url" v-model="redirectLink" class="redirect_link_field mt-2 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:text-sm sm:leading-6" placeholder="Redirect Link">
        <p class="text-xs text-gray-600 mt-2">Leave empty to disable</p>
    </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import debounce from 'lodash.debounce';

const emit = defineEmits(['updateLink'])
const redirectLink = ref('')

watch(redirectLink, debounce((newVal, oldVal) => {
    emit('updateLink', {
        item: redirectLink.value,
        name: 'submit',
        type: 'engage-form'
    })
}),700)
</script>

<style>

</style>