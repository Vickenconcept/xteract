<template>
    <div class="mb-3">
        <label :for="'password_field-'+label.replace(' ','-')" class="block text-sm font-medium leading-6 text-gray-900">{{ label }}</label>
        <input type="password" v-model="password" :id="'password_field-'+label.replace(' ','-')" class="password_field mt-2 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:text-sm sm:leading-6" :placeholder="placeholder" :required="required"/>
    </div>
</template>

<script setup>
const props = defineProps({
    label: String,
    placeholder: String,
    required: Boolean
})

let password = defineModel()

</script>

<style>

</style>