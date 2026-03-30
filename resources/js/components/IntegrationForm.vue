<template>
    <TransitionRoot as="template" :show="open">
        <Dialog class="relative z-10" @close="open = false">
        <TransitionChild as="template" enter="ease-out duration-300" enter-from="opacity-0" enter-to="opacity-100" leave="ease-in duration-200" leave-from="opacity-100" leave-to="opacity-0">
            <div class="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" />
        </TransitionChild>

        <div class="fixed inset-0 z-10 w-screen overflow-y-auto">
            <div class="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
            <TransitionChild as="template" enter="ease-out duration-300" enter-from="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95" enter-to="opacity-100 translate-y-0 sm:scale-100" leave="ease-in duration-200" leave-from="opacity-100 translate-y-0 sm:scale-100" leave-to="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95">
                <DialogPanel class="relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg">
                <form @submit.prevent="connect">
                    <div class="bg-white px-4 pb-4 pt-5 sm:p-6 sm:pb-4">
                        <div class="sm:flex sm:items-start">
                        <!-- <div class="mx-auto flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-red-100 sm:mx-0 sm:h-10 sm:w-10">
                            
                        </div> -->
                        <div class="mt-3 text-center sm:mx-4 sm:mt-0 sm:text-left w-full">
                            <DialogTitle as="h3" class="text-base font-semibold leading-6 text-[#ED7FB5]">Connect Your {{ model.name }} Account</DialogTitle>
                            <div class="mt-2">
                                <p class="text-sm text-gray-500">
                                    Integrate and sync contact details to your favourite apps.
                                </p>

                                <div class="mt-6" v-if="hasApiKeyField.includes(model.name)">
                                    <label for="api-key" class="block text-sm font-medium leading-6 text-gray-900"></label>
                                    <div class="mt-2">
                                        <input type="text" v-model="model.fields.apiKey" id="api-key" autocomplete="api-key" class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:text-sm sm:leading-6"
                                        placeholder="API Key"
                                        required=""/>
                                    </div>
                                </div>
                                <div class="mt-3" v-if="hasListIdField.includes(model.name)">
                                    <label for="list-id" class="block text-sm font-medium leading-6 text-gray-900"></label>
                                    <div class="mt-2">
                                        <input type="text" v-model="model.fields.listId" id="list-id" autocomplete="list-id" class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:text-sm sm:leading-6"
                                        placeholder="List ID"
                                        required=""/>
                                    </div>
                                </div>
                                
                                <div class="mt-3" v-if="model.name == 'ActiveCampaign'">
                                    <label for="accountUrl" class="block text-sm font-medium leading-6 text-gray-900"></label>
                                    <div class="mt-2">
                                        <input type="url" v-model="model.fields.accountUrl" id="accountUrl" autocomplete="accountUrl" class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:text-sm sm:leading-6"
                                        placeholder="Account URL"
                                        required=""/>
                                    </div>
                                </div>
                                <div class="mt-3" v-if="model.name == 'ConvertKit'">
                                    <label for="formId" class="block text-sm font-medium leading-6 text-gray-900"></label>
                                    <div class="mt-2">
                                        <input type="text" v-model="model.fields.formId" id="formId" autocomplete="" class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:text-sm sm:leading-6"
                                        placeholder="Form ID"
                                        required=""/>
                                    </div>
                                </div>
                                <div class="mt-3" v-if="['Drip','Twilio'].includes(model.name)">
                                    <label for="accountId" class="block text-sm font-medium leading-6 text-gray-900"></label>
                                    <div class="mt-2">
                                        <input type="text" v-model="model.fields.accountId" id="accountId" autocomplete="" class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:text-sm sm:leading-6"
                                        placeholder="Account ID"
                                        required=""/>
                                    </div>
                                </div>
                                <div class="mt-3" v-if="model.name == 'Twilio'">
                                    <label for="authToken" class="block text-sm font-medium leading-6 text-gray-900"></label>
                                    <div class="mt-2">
                                        <input type="text" v-model="model.fields.authToken" id="authToken" autocomplete="" class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:text-sm sm:leading-6"
                                        placeholder="Auth Token"
                                        required=""/>
                                    </div>
                                </div>
                                <div class="mt-3" v-if="model.name == 'Twilio'">
                                    <label for="twilioPhone" class="block text-sm font-medium leading-6 text-gray-900"></label>
                                    <div class="mt-2">
                                        <input type="text" v-model="model.fields.twilioPhone" id="twilioPhone" autocomplete="" class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:text-sm sm:leading-6"
                                        placeholder="Twilio Phone Number"
                                        required=""/>
                                    </div>
                                </div>
                                <div class="mt-3" v-if="model.name == 'Agora'">
                                    <div>
                                        <label for="applicationId" class="block text-sm font-medium leading-6 text-gray-900"></label>
                                        <div class="mt-2">
                                            <input type="text" v-model="model.fields.applicationId" id="applicationId" autocomplete="" class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:text-sm sm:leading-6"
                                            placeholder="Application ID"
                                            required=""/>
                                        </div>
                                    </div>
                                    <div class="mt-3">
                                        <label for="certificate" class="block text-sm font-medium leading-6 text-gray-900"></label>
                                        <div class="mt-2">
                                            <input type="text" v-model="model.fields.certificate" id="certificate" autocomplete="" class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:text-sm sm:leading-6"
                                            placeholder="Certificate"
                                            required=""/>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        </div>
                    </div>
                    <div class="bg-gray-50 px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6">
                        <button type="submit" class="inline-flex w-full justify-center rounded-md bg-black px-3 py-2 text-sm font-semibold text-white shadow-sm  sm:ml-3 sm:w-auto ">Connect account</button>
                        <button type="button" class="mt-3 inline-flex w-full justify-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 sm:mt-0 sm:w-auto" @click="open = false" ref="cancelButtonRef">Cancel</button>
                    </div>
                </form>
                </DialogPanel>
            </TransitionChild>
            </div>
        </div>
        </Dialog>
    </TransitionRoot>
</template>

<script setup>
import { ref, watch } from 'vue'
import { Dialog, DialogPanel, DialogTitle, TransitionChild, TransitionRoot } from '@headlessui/vue'

const props = defineProps({
    fields: Object,
    show: Boolean
})
const emit = defineEmits(['updateShowModal','saveIntegration'])

let model = ref(props.fields)
let open = ref(props.show)

const hasApiKeyField = ['MailChimp','ActiveCampaign','ConvertKit','GetResponse','Drip','HubSpot','Autopilot','SendInBlue','Klaviyo']
const hasListIdField = ['MailChimp','GetResponse','SendInBlue','Klaviyo']

watch(() => props.show, (newVal, oldVal) => {
    if(newVal)
    open.value = newVal;
})

watch(() => props.fields, (newVal, oldVal) => {
    model.value = newVal
},{deep:true})

watch(open, (newVal, oldVal) => {
    if(!newVal) emit('updateShowModal')
})

const connect = () => {
    model.value.status = 'connected'
    emit('saveIntegration', model.value)
    open.value = false
}
</script>

<style>

</style>