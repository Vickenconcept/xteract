<template>
    <div>
        <div>
            <label for="asset-upload" class="block w-full text-sm font-medium leading-6 text-gray-900 pt-3">
                Upload or Import Asset
            </label>
            <button @click="open=true" type="button" class="mt-2 flex w-full justify-center rounded-md bg-black px-2.5 py-2 text-sm font-semibold leading-6 text-white shadow-sm  focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black">
                Upload file
            </button>
        </div>

        <TransitionRoot as="template" :show="open">
            <Dialog class="relative" style="z-index: 4000;" @close="open = false">
                <TransitionChild as="template" enter="ease-out duration-300" enter-from="opacity-0" enter-to="opacity-100" leave="ease-in duration-200" leave-from="opacity-100" leave-to="opacity-0">
                    <div class="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" />
                </TransitionChild>

                <div class="fixed inset-0 z-10 w-screen overflow-y-auto">
                    <div class="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
                    <TransitionChild as="template" enter="ease-out duration-300" enter-from="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95" enter-to="opacity-100 translate-y-0 sm:scale-100" leave="ease-in duration-200" leave-from="opacity-100 translate-y-0 sm:scale-100" leave-to="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95">
                        <DialogPanel class="relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-3xl">
                        <div class="bg-white px-4 pb-4 pt-5 sm:p-6 sm:pb-4 mb-4">
                            <div class="sm:flex sm:items-start">
                                <div class="mt-3 text-center sm:mt-0 sm:text-left">
                                    <DialogTitle as="h3" class="text-base font-semibold text-gray-900">Asset Library</DialogTitle>
                                    <div class="mt-2">
                                        <!-- Upload section -->
                                        <div class="mt-4 flex justify-center rounded-lg border border-dashed border-gray-900/25 px-6 py-4">
                                            <div class="text-center">
                                                <font-awesome-icon icon="fa-regular fa-image" class="mx-auto h-12 w-12 text-gray-300" aria-hidden="true"/>
                                                <div class="mt-4 flex text-sm leading-6 text-gray-600">
                                                    <label for="file-upload" class="relative cursor-pointer rounded-md bg-white font-semibold  focus-within:outline-none focus-within:ring-0 focus-within:ring-black focus-within:ring-offset-2 hover:text-indigo-500">
                                                        <span>Choose a file to upload</span>
                                                        <input accept="video/*, image/*, audio/*" id="file-upload" name="file-upload" type="file" class="sr-only" @change="uploadFile($event, 'asset-uploads')" />
                                                    </label>
                                                </div>
                                                <p class="text-xs leading-5 text-gray-600"></p>
                                            </div>
                                        </div>

                                        <div class="mt-4">
                                            <div class="grid grid-cols-10 gap-3">
                                                <div v-for="item in assetLibrary.data" :key="item.id" 
                                                    class="col-span-2 mb-2"
                                                >
                                                    <div v-if="item.mimeType.split('/')[0] == 'image'" 
                                                        class="border border-2 rounded shadow-md h-28 asset-container">
                                                        <img 
                                                        :src="`${item.cdnUrl}/${item.file}`" 
                                                        :alt="item.originalName" 
                                                        class="rounded w-full h-full">

                                                        <div class="overlay flex justify-center px-4">
                                                            <button type="button" @click="useAsset(item)" class="w-full rounded-md bg-black text-white hover:text-white focus:outline-none focus:ring-0 focus:ring-white focus:ring-offset-0 focus:ring-offset-gray-800 px-4 py-2 text-xs">
                                                                Use asset
                                                            </button>
                                                        </div>
                                                    </div>
                                                    
                                                    <div v-if="['audio','video'].includes(item.mimeType.split('/')[0])" 
                                                        class="border border-2 rounded shadow-md h-28 asset-container">
                                                        <div v-if="item.mimeType.split('/')[0] == 'audio'" class="text-center pt-8 pl-1">
                                                            <font-awesome-icon icon="fa-solid fa-music" class="text-gray-400 text-6xl"/>
                                                            <audio controls class="pt-3 ">
                                                                <source :src="`${item.cdnUrl}/${item.file}`" :type="item.mimeType">
                                                                Your browser does not support the audio element.
                                                            </audio>
                                                        </div>

                                                        <div v-if="item.mimeType.split('/')[0] == 'video'" class="text-center pt-1">
                                                            <video controls class="w-full rounded">
                                                                <source :src="`${item.cdnUrl}/${item.file}`" :type="item.mimeType">
                                                                Your browser does not support the audio element.
                                                            </video>
                                                        </div>

                                                        <div class="overlay flex justify-center px-4">
                                                            <button type="button" @click="useAsset(item)" class="w-full rounded-md bg-black text-white hover:text-white focus:outline-none focus:ring-0 focus:ring-white focus:ring-offset-0 focus:ring-offset-gray-800 px-4 py-2 text-xs">
                                                                Use asset
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <!-- paginate -->
                                            <div class="mt-10" v-if="assetLibrary.data.length">
                                                <nav class="isolate inline-flex -space-x-px rounded-md shadow-sm" aria-label="Pagination">
                                                    <a 
                                                    v-for="(link, i) of assetLibrary.meta.links" 
                                                    :key="i"
                                                    :disabled="!link.url"
                                                    href="#"
                                                    @click="paginate($event,link)"
                                                    aria-current="page"
                                                    class="relative inline-flex items-center px-2 py-1 border text-sm
                                                    font-medium whitespace-nowrap"
                                                    :class="[
                                                        link.active 
                                                        ? 'z-10 bg-indigo-50 border-indigo-500 text-indigo-600' 
                                                        : 'bg-white border-gray-300 text-gray-500 hover:bg-gray-50',
                                                        i === 0 ? 'rounded-l-md' : '',
                                                        i === assetLibrary.meta.links.length - 1 ? 'rounded-r-md' : '',
                                                    ]"
                                                    v-html="link.label"
                                                    >
                                                    </a>
                                                </nav>
                                            </div>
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
    </div>
</template>

<script setup>
import { ref, watch, computed } from 'vue'
import { Dialog, DialogPanel, DialogTitle, TransitionChild, TransitionRoot } from '@headlessui/vue'
import { useMyAssetStore } from '../../stores/assetStore';

const assetStore = useMyAssetStore()
const assetLibrary = computed(() => assetStore.getFeedbackLibrary)

const props = defineProps({
    source: String
})
const emit = defineEmits(['useAsset'])

const open = ref(false)
const loader = ref(0)

watch(open, (newVal, oldVal) => {
    if(newVal) getAssetLibrary();
})

const uploadFile = (ev, source) => {
    let payload = {
        file: ev.target.files[0],
        folder: source,
        category: 'asset'
    }
    assetStore.uploadFile(payload, res => {
        setTimeout(() => assetStore.uploadProgress = 0, 3000)
        assetStore.fetchAssets('', callback => {})
    })
}

const getAssetLibrary = () => {
    loader.value = 1
    assetStore.fetchAssets('', res => {
        if(res.status === 'success'){
            if(res.data.data.length){
                loader.value = 2
            }else{
                loader.value = 3
            }
        }else{
            loader.value = 3
        }
    })
}

const useAsset = data => {
    open.value = false
    emit('useAsset', data)
}

const paginate = (ev, link) => {
    ev.preventDefault();
    if(!link.url || link.active) return;
    assetStore.paginateAsset(link.url)
}
</script>

<style>
.asset-container{
    position: relative;
}
.overlay {
    position: absolute;
    bottom: 0;
    background: rgb(0, 0, 0);
    background: rgba(0, 0, 0, 0.5); /* Black see-through */
    color: #f1f1f1;
    width: 100%;
    transition: .5s ease;
    opacity:0;
    color: white;
    font-size: 20px;
    padding: 8px;
    /* text-align: right; */
}
/* When you mouse over the container, fade in the overlay title */
.asset-container:hover .overlay {
  opacity: 1;
}
</style>