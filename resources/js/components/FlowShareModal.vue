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
                        <div class="bg-white px-4 pb-4 pt-5 sm:p-6 sm:pb-4">
                            <div class="sm:flex sm:items-start">
                            <!-- <div class="mx-auto flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-red-100 sm:mx-0 sm:h-10 sm:w-10">
                                <ExclamationTriangleIcon class="h-6 w-6 text-red-600" aria-hidden="true" />
                            </div> -->
                            <div class="mt-3 text-center sm:ml-4 sm:mt-0 sm:text-left">
                                <DialogTitle as="h3" class="text-base font-semibold leading-6 text-gray-900">
                                    Distribute Your interface To Your Audience
                                </DialogTitle>
                                <div class="mt-2">
                                    <p class="text-sm">Click any options below and choose a your preferred interface share option.</p>
                                    <div id="social" class="flex gap-3 -mx-2 mt-4">
                                        <a :href="`https://www.facebook.com/sharer/sharer.php?u=${helper.siteUrl}/${flow.url_tag}`" target="_blank" rel="noopener noreferrer nofollow" class="text-white bg-black text-center p-3 rounded-lg">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff" fill="none" stroke-linecap="round" stroke-linejoin="round">
                                                <title>Share on Facebook</title>
                                                <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                                                <path d="M7 10v4h3v7h4v-7h3l1 -4h-4v-2a1 1 0 0 1 1 -1h3v-4h-3a5 5 0 0 0 -5 5v2h-3"></path>
                                            </svg>
                                        </a>
                                        <a :href="`https://x.com/intent/tweet?url=${helper.siteUrl}/${flow.url_tag}&amp;title=${flow.page_title}`" target="_blank" rel="noopener noreferrer nofollow" class="text-white bg-black text-center p-3 rounded-lg">
                                            <svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" version="1.1" id="Layer_1" width="44" height="44" viewBox="0 0 24 24" fill="#fff" style="enable-background:new 0 0 24 24;" xml:space="preserve"><path d="M14.095479,10.316482L22.286354,1h-1.940718l-7.115352,8.087682L7.551414,1H1l8.589488,12.231093L1,23h1.940717  l7.509372-8.542861L16.448587,23H23L14.095479,10.316482z M11.436522,13.338465l-0.871624-1.218704l-6.924311-9.68815h2.981339  l5.58978,7.82155l0.867949,1.218704l7.26506,10.166271h-2.981339L11.436522,13.338465z"/></svg>
                                        </a>
                                        <a :href="`https://www.linkedin.com/sharing/share-offsite/?url=${helper.siteUrl}/${flow.url_tag}`" target="_blank" rel="noopener noreferrer nofollow" class="text-white bg-black text-center p-3 rounded-lg">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff" fill="none" stroke-linecap="round" stroke-linejoin="round">
                                                <title>Share on LinkedIn</title>
                                                <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                                                <rect x="4" y="4" width="16" height="16" rx="2"></rect>
                                                <line x1="8" y1="11" x2="8" y2="16"></line>
                                                <line x1="8" y1="8" x2="8" y2="8.01"></line>
                                                <line x1="12" y1="16" x2="12" y2="11"></line>
                                                <path d="M16 16v-3a2 2 0 0 0 -4 0"></path>
                                            </svg>
                                        </a>
                                        <a @click="copyFlowLink(`${helper.siteUrl}/${flow.url_tag}`)" style="cursor: pointer" class="text-white bg-black text-center p-3 rounded-lg">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff" fill="none" stroke-linecap="round" stroke-linejoin="round">
                                                <title>Direct Link</title>
                                                <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                                                <path d="M10 14a3.5 3.5 0 0 0 5 0l4 -4a3.5 3.5 0 0 0 -5 -5l-.5 .5"></path>
                                                <path d="M14 10a3.5 3.5 0 0 0 -5 0l-4 4a3.5 3.5 0 0 0 5 5l.5 -.5"></path>
                                            </svg>
                                        </a>
                                    </div>
                                </div>
                            </div>
                            </div>
                        </div>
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
import helper from '../includes/helper'
import notify from '../includes/notify'

const props = defineProps({
    show: Boolean,
    flow: Object
})
const emit = defineEmits(['updateShow'])

const open = ref(props.show)

watch(() => props.show, (newVal, oldVal) => {
    if(newVal) open.value = newVal
})

watch(open, (newVal, oldVal) => {
    if(!newVal) emit('updateShow')
})

function copyFlowLink(link){
    helper._copyToClipboard(link)
    notify.notifySuccess('Link copied')
}
</script>

<style>

</style>