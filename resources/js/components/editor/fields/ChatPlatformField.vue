<template>
    <div>
        <label for="chat-platform" class="block text-sm font-medium leading-6 text-gray-900">Choose Chat Platform</label>
        <select v-model="platform" history_type="select" history_data="click_to_chat" class="block w-full mt-2 rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:max-w-xs sm:text-sm sm:leading-6">
            <option selected="" disabled="" readonly="" value="none">Choose an option</option>
            <option value="CrispChat">CrispChat
            </option>
            <option value="Intercom">Intercom
            </option>
            <option value="Tidio">Tidio</option>
            <option value="Drift">Drift</option>
            <option value="Freshchat">Freshchat
            </option>
            <option value="Hubspot">Hubspot
            </option>
            <option value="Zendesk">Zendesk
            </option>
            <option value="Salesforce">
                Salesforce</option>
            <option value="Livechat">Livechat
            </option>
            <option value="Olark">Olark</option>
            <option value="Chaport">Chaport</option>
            <option value="MessageBird">MessageBird</option>
            <option value="Tawk">Tawk.to</option>
            <option value="BirdSeed">BirdSeed</option>
            <option value="Jivochat">Jivochat</option>
            <option value="Kustomer">Kustomer</option>
        </select>
    </div>
</template>

<script setup>
let platform = defineModel()
</script>

<style>

</style>