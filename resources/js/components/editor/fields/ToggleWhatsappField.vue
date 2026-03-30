<template>
    <div class="block mb-3 px-2.5 py-4 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
        <div class="flex gap-2">
            <label for="whatsapp-toggle" class="block w-full text-sm font-medium leading-6 text-gray-900">WhatsApp</label>
            <label class="inline-flex items-center cursor-pointer">
                <input type="checkbox" id="whatsapp-toggle" value="" class="sr-only peer" @change="toogleField">
                <div class="relative w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-indigo-300 dark:peer-focus:ring-indigo-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:w-5 after:h-5 after:transition-all dark:border-gray-600 peer-checked:bg-[#ED7FB5]"></div>
                <span class="ms-3 text-sm font-medium text-gray-900 dark:text-gray-300"></span>
            </label>
        </div>
        <!-- Checkbox -->
        <div class="mt-3 mb-3 flex space-x-6">
            <div class="flex items-center gap-x-2">
                <input v-model="model.current" id="whatsapp-phone-chat" name="whatsapp-chat-type" type="radio" value="phone" class="relative size-4 appearance-none rounded-full border border-gray-300 bg-white before:absolute before:inset-1 before:rounded-full before:bg-white not-checked:before:hidden checked:border-[#ED7FB5] checked:bg-[#ED7FB5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-300 disabled:border-gray-300 disabled:bg-gray-100 disabled:before:bg-gray-400 forced-colors:appearance-auto forced-colors:before:hidden" />
                <label for="whatsapp-phone-chat" class="block text-sm/6 font-medium text-gray-900">Phone</label>
            </div>
            <div class="flex items-center gap-x-2">
                <input v-model="model.current" id="whatsapp-channel-chat" name="whatsapp-chat-type" type="radio" value="channel" class="relative size-4 appearance-none rounded-full border border-gray-300 bg-white before:absolute before:inset-1 before:rounded-full before:bg-white not-checked:before:hidden checked:border-[#ED7FB5] checked:bg-[#ED7FB5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-300 disabled:border-gray-300 disabled:bg-gray-100 disabled:before:bg-gray-400 forced-colors:appearance-auto forced-colors:before:hidden" />
                <label for="whatsapp-channel-chat" class="block text-sm/6 font-medium text-gray-900">Channel</label>
            </div>
        </div>
        <input v-if="model.current == 'channel'" type="text" v-model="model.channelLink" class="whatsapp_channel_link_field mt-2 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:text-sm sm:leading-6" placeholder="Channel Link">
        <input v-else type="tel" v-model="model.phone" class="whatsapp_phone_field mt-2 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:text-sm sm:leading-6" placeholder="Phone number">
    </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import debounce from 'lodash.debounce';

const emit = defineEmits(['updateField'])

let model = ref({
    channelLink: '',
    phone: '',
    current: 'phone',
    state: false,
    item: '',
    name: 'whatsapp',
    data_name: 'whatsapp',
    type: 'engage-conversation'
})

watch(() => [
    model.value.channel, 
    model.value.phone
], debounce((newVal, oldVal) => {
    if(model.value.current == 'phone')
        model.value.item = newVal[1]
    else
        model.value.item = newVal[0]

    emit('updateField', model.value)
}),700)

function toogleField(e){
    model.value.state = e.target.checked
    emit('updateField', model.value)
}
</script>

<style>

</style>