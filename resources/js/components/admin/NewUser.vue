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
                            <form @submit.prevent="save">
                                <div class="bg-white px-4 pb-4 pt-5 sm:p-6 sm:pb-4">
                                    <div class="mt-3 text-center sm:mx-4 sm:mt-0 sm:text-left w-full">
                                        <DialogTitle as="h3" class="text-base font-semibold leading-6 text-[#ED7FB5]">New User</DialogTitle>
                                        <div class="mt-2 pe-6">
                                            <p class="text-sm text-gray-500">
                                                Manage users.
                                            </p>
                                            <div class="mt-3">
                                                <label for="name-label" class="block text-sm font-medium leading-6 text-gray-900"></label>
                                                <div class="mt-2">
                                                    <input v-model="model.name" type="text" autocomplete="user-name" class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:text-sm sm:leading-6"
                                                    placeholder="Name"
                                                    required=""/>
                                                </div>
                                            </div>
                                            <div class="mt-3">
                                                <label for="email-label" class="block text-sm font-medium leading-6 text-gray-900"></label>
                                                <div class="mt-2">
                                                    <input v-model="model.email" type="email" autocomplete="user-email" class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:text-sm sm:leading-6"
                                                    placeholder="Email"
                                                    required=""/>
                                                </div>
                                            </div>
                                            <div class="mt-3">
                                                <label for="password-label" class="block text-sm font-medium leading-6 text-gray-900"></label>
                                                <div class="mt-2">
                                                    <input v-model="model.password" type="password" autocomplete="user-password" class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:text-sm sm:leading-6"
                                                    placeholder="Password"
                                                    required=""/>
                                                </div>
                                            </div>
                                            <div class="mt-3">
                                                <label for="password_confirmation-label" class="block text-sm font-medium leading-6 text-gray-900"></label>
                                                <div class="mt-2">
                                                    <input v-model="model.password_confirmation" type="password" autocomplete="user-password" class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:text-sm sm:leading-6"
                                                    placeholder="Confirm Password"
                                                    required=""/>
                                                </div>
                                            </div>
                                            <div class="mt-3">
                                                <label for="package-layout" class="block text-sm font-medium leading-6 text-gray-900"></label>
                                                <div class="mt-2">
                                                    <select v-model="model.role" id="package-layout" name="package-layout" autocomplete="package-layout" class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:text-sm sm:leading-6" required>
                                                        <option value="" disabled selected hidden class="text-gray-400">Select package</option>
                                                        <option v-for="item in roles" :key="item.id" :value="item.id">
                                                            {{ item.name }}
                                                        </option>
                                                    </select>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div class="bg-gray-50 px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6">
                                    <button type="submit" class="inline-flex w-full justify-center rounded-md bg-black px-3 py-2 text-sm font-semibold text-white shadow-sm sm:ml-3 sm:w-auto">Save</button>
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
import { ref, watch, computed } from 'vue'
import { Dialog, DialogPanel, DialogTitle, TransitionChild, TransitionRoot } from '@headlessui/vue'

const props = defineProps({
    show: Boolean,
    roles: Array
})
const emit = defineEmits(['save','updateShow'])
const open = ref(props.show)

let model = ref({
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
    role: '',
})

watch(() => props.show, (newVal, oldVal) => {
    open.value = newVal
})

watch(open, (newVal, oldVal) => {
    if(!newVal) emit('updateShow')
})

const save = () => {
    emit('save', model.value)
    model.value.name = ''
    model.value.email = ''
    model.value.password = ''
    model.value.password_confirmation = ''
    model.value.role = ''
}
</script>

<style>

</style>