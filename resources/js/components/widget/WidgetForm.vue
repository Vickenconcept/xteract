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
                    <form @submit.prevent="saveWidget">
                        <div class="bg-white px-4 pb-4 pt-5 sm:p-6 sm:pb-4">
                            <div class="sm:flex sm:items-start">
                            <!-- <div class="mx-auto flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-red-100 sm:mx-0 sm:h-10 sm:w-10">
                                
                            </div> -->
                            <div class="mt-3 text-center sm:mx-4 sm:mt-0 sm:text-left w-full">
                                <DialogTitle as="h3" class="text-base font-semibold leading-6 text-[#ED7FB5]">Widget</DialogTitle>
                                <div class="mt-2">
                                    <p class="text-sm text-gray-500">
                                        Manage interface widgets for your multiple websites.
                                    </p>
                                    <div class="mt-6">
                                        <label for="widget-label" class="block text-sm font-medium leading-6 text-gray-900"></label>
                                        <div class="mt-2">
                                            <input v-model="model.name" type="text" id="widget-label" autocomplete="widget-name" class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-pink-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:text-sm sm:leading-6"
                                            placeholder="Widget label"
                                            required=""/>
                                        </div>
                                    </div>
                                    <div class="mt-3">
                                        <small class="text-gray-500"><em>NB: Widget will only work on the below website.</em></small>
                                        <label for="widget-website" class="block text-sm font-medium leading-6 text-gray-900"></label>
                                        <div class="mt-2">
                                            <input v-model="model.website" type="url" id="widget-website" autocomplete="widget-website" class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-pink-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:text-sm sm:leading-6"
                                            placeholder="https://example.com"/>
                                        </div>
                                    </div>
                                    <div class="mt-3">
                                        <label for="widget-flow" class="block text-sm font-medium leading-6 text-gray-900">Interface</label>
                                        <div class="mt-2">
                                            <select v-model="model.flowId" id="widget-flow" name="widget-flow" autocomplete="widget-flow" class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-pink-300 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:text-sm sm:leading-6" required>
                                                <option value="" hidden>Select interface</option>
                                                <option :value="item.id" v-for="item in flowList" :key="item.id">{{ item.name }}</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div class="mt-3">
                                        <label for="widget-layout" class="block text-sm font-medium leading-6 text-gray-900">Layout</label>
                                        <div class="mt-2">
                                            <select v-model="model.layout" id="widget-layout" name="widget-layout" autocomplete="widget-layout" class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-pink-300 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:text-sm sm:leading-6">
                                                <option value="circle">Circle</option>
                                                <option value="square">Square</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div class="mt-3 flex gap-3">
                                        <div>
                                            <label for="widget-layout-height" class="block text-sm font-medium leading-6 text-gray-900">Height</label>
                                            <div class="mt-2">
                                                <input v-model="model.layoutHeight" type="number" id="widget-layout-height" autocomplete="widget-layout-height" class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-pink-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:text-sm sm:leading-6"
                                                placeholder="100"
                                                required=""/>
                                            </div>
                                        </div>
                                        <div>
                                            <label for="widget-layout-width" class="block text-sm font-medium leading-6 text-gray-900">Width</label>
                                            <div class="mt-2">
                                                <input v-model="model.layoutWidth" type="number" id="widget-layout-width" autocomplete="widget-layout-width" class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-pink-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:text-sm sm:leading-6"
                                                placeholder="100"
                                                required=""/>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="mt-5">
                                        <div class="flex justify-between">
                                            <label for="widget-layout-width" class="block text-sm font-medium leading-6 text-gray-900">Widget logo</label>
                                            <div>
                                                <nav class="isolate inline-flex -space-x-px rounded-md shadow-sm" aria-label="Pagination">
                                                    <div v-for="(link, i) of assetMeta.links" :key="i">
                                                        <a 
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
                                                            i === assetMeta.links.length - 1 ? 'rounded-r-md' : '',
                                                        ]"
                                                        v-html="link.label"
                                                        v-if="link.label.includes('Previous') || link.label.includes('Next')"
                                                        >
                                                        </a>
                                                    </div>
                                                </nav>
                                            </div>
                                        </div>
                                        <div class="mt-2">
                                            <div class="grid grid-cols-10 space-x-1 border border-2 p-3 rounded-md">
                                                <div class="col-span-2 mb-2 cursor-pointer" v-for="(item,i) in assetData" :key="i">
                                                    <div @click="selectAsset(item)">
                                                        <img
                                                        v-if="item.mimeType.split('/')[0] == 'image'"
                                                        class="w-16 h-16 rounded border" 
                                                        :class="[item.id == selectedAsset.id || item.file == model.logo ? 'border-pink-400 border-2':'hover:border-pink-300 hover:border-2']"
                                                        :src="`${item.cdnUrl}/${item.file}`"
                                                        alt="avatar">
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            </div>
                        </div>
                        <div class="bg-gray-50 px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6">
                            <button type="submit" class="inline-flex w-full justify-center rounded-md bg-black px-3 py-2 text-sm font-semibold text-white shadow-sm  sm:ml-3 sm:w-auto">Save</button>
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
    data: Object,
    assetData: Array,
    assetMeta: Object,
    flowList: Array
})
const emit = defineEmits(['updateShow','saveWidget'])
const open = ref(props.show)

let model = ref(props.data)
let selectedAsset = ref({
    id: null,
    originalName: '',
    mimeType: '',
    filesize: null,
    file: null,
    category: '',
    cdnUrl: null
})
let saveDisabled = ref(false)

watch(() => props.show, (newVal, oldVal) => {
    // if(newVal) open.value = newVal
    open.value = newVal
})

watch(() => props.data, (newVal, oldVal) => {
    model.value = newVal
},{deep: true})

watch(open, (newVal, oldVal) => {
    if(!newVal) emit('updateShow')
})

const selectAsset = (data) => {
    selectedAsset.value = data
    model.value.logo = data.file
}

const saveWidget = () => {
    emit('saveWidget', model.value)
}
</script>

<style>

</style>