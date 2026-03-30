<template>
    <div class="">
        <label for="message-email-field" class="block text-sm font-medium leading-6 text-gray-900">Message Recipient Email</label>
        <input type="email" v-model="messageEmail" history_type="input" history_data="recipient" class="message_email_field mt-2 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6" placeholder="Email address..."/>
    </div>
</template>

<script setup>
let messageEmail = defineModel()
</script>

<style>

</style>