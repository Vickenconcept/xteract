<template>
    <div class="mt-2">
        <label for="external-media-url" class="block text-sm font-medium leading-6 text-gray-900">Use External Media</label>
        <input v-model="mediaUrl" 
        type="url"
        class="editor_brick_image_field mt-2 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:text-sm sm:leading-6" 
        placeholder="https://custom-link.com"/>
    </div>
</template>

<script setup>

let mediaUrl = defineModel()

</script>

<style>

</style>