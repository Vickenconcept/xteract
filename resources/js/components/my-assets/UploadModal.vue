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
                        
                    </div> -->
                    <div class="mt-3 text-center sm:mx-4 sm:mt-0 sm:text-left w-full">
                        <DialogTitle as="h3" class="text-base font-semibold leading-6 text-[#ED7FB5]">Upload Media</DialogTitle>
                        <div class="mt-2">
                            <p class="text-sm text-gray-500">
                                Select file to import media from your device.
                            </p>
                            <div class="mt-4 flex justify-center rounded-lg border border-dashed border-gray-900/25 px-6 py-10">
                                <div class="text-center">
                                    <font-awesome-icon icon="fa-regular fa-image" class="mx-auto h-12 w-12 text-gray-300" aria-hidden="true"/>
                                    <div class="mt-4 flex text-sm leading-6 text-gray-600">
                                    <label for="file-upload" class="relative cursor-pointer rounded-md bg-white font-semibold focus-within:outline-none focus-within:ring-0 focus-within:ring-indigo-600 focus-within:ring-offset-2 hover:text-indigo-500">
                                        <span>Choose a file to upload</span>
                                        <input accept="video/*, image/*, audio/*" id="file-upload" name="file-upload" type="file" class="sr-only" @change="uploadFile($event, 'asset-uploads')" />
                                    </label>
                                    <!-- <p class="pl-1">or drag and drop</p> -->
                                    </div>
                                    <p class="text-xs leading-5 text-gray-600"></p>
                                </div>
                            </div>
                        </div>
                        <div class="mt-2">
                            <div class="w-full bg-gray-200 rounded-full h-1.5" v-if="progress > 0">
                                <div class="bg-indigo-600 h-1.5 rounded-full" :style="{'width': `${progress}%`}"></div>
                            </div>
                        </div>
                    </div>
                    </div>
                </div>
                <div class="bg-gray-50 px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6">
                    <button type="button" class="mt-3 inline-flex w-full justify-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 sm:mt-0 sm:w-auto" @click="open = false" ref="cancelButtonRef">Cancel</button>
                </div>
                </DialogPanel>
            </TransitionChild>
            </div>
        </div>
        </Dialog>
    </TransitionRoot>
</template>

<script setup>
import { ref, watch, computed } from 'vue'
import { useMyAssetStore } from '../../stores/assetStore';
import { Dialog, DialogPanel, DialogTitle, TransitionChild, TransitionRoot } from '@headlessui/vue'

const assetStore = useMyAssetStore()
const progress = computed(() => assetStore.getUpoadProgress)
const props = defineProps({
    show: Boolean
})
const emit = defineEmits(['updateShow'])
const open = ref(props.show)

watch(() => props.show, (newVal, oldVal) => {
    if(newVal) open.value = newVal
})

watch(open, (newVal, oldVal) => {
    if(!newVal) emit('updateShow')
})

const uploadFile = (ev, source) => {
    let payload = {
        file: ev.target.files[0],
        folder: source,
        category: 'asset'
    }
    assetStore.uploadFile(payload, res => {
        setTimeout(() => assetStore.uploadProgress = 0, 3000)
        open.value = false
        assetStore.fetchAssets('asset', callback => {})
        assetStore.fetchAssets('feedback', callback => {})
    })
}
</script>

<style>

</style>