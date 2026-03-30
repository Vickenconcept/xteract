<template>
    <div>
        <h1 class="text-xl font-semibold">Assets ({{ meta?.categoryTotal || 0 }})</h1>
        <div class="mt-4">
            <div class="grid grid-cols-12 gap-3">
                <div v-for="item in data" :key="item.id" 
                    class="col-span-2 border border-2 rounded shadow-md h-46 asset-container"
                >
                    <img 
                    v-if="item.mimeType.split('/')[0] == 'image'"
                    :src="`${item.cdnUrl}/${item.file}`" 
                    :alt="item.originalName" 
                    class="rounded w-full h-full">

                    <div v-else-if="item.mimeType.split('/')[0] == 'audio'" class="text-center pt-8 pl-1">
                        <font-awesome-icon icon="fa-solid fa-music" class="text-gray-400 text-6xl"/>
                        <audio controls class="pt-3 ">
                            <source :src="`${item.cdnUrl}/${item.file}`" :type="item.mimeType">
                            Your browser does not support the audio element.
                        </audio>
                    </div>
                    
                    <div v-else-if="item.mimeType.split('/')[0] == 'video'" class="text-center pt-4">
                        <video controls class="mt-3 w-full rounded">
                            <source :src="`${item.cdnUrl}/${item.file}`" :type="item.mimeType">
                            Your browser does not support the audio element.
                        </video>
                    </div>
                    <div class="overlay flex justify-end rounded-b">
                        <div>
                            <Menu as="div" class="relative ml-3">
                                <div>
                                    <MenuButton class="relative flex max-w-xs py-2 px-2 items-center rounded-full bg-[#F5F5F5] text-sm focus:outline-none focus:ring-0 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-800">
                                        <span class="absolute -inset-1.5" />
                                        <span class="sr-only">Open user menu</span>
                                        <font-awesome-icon icon="fa-solid fa-ellipsis-vertical" class="text-[#787878] w-4 h-4" />
                                    </MenuButton>
                                </div>
                                <transition enter-active-class="transition ease-out duration-100" enter-from-class="transform opacity-0 scale-95" enter-to-class="transform opacity-100 scale-100" leave-active-class="transition ease-in duration-75" leave-from-class="transform opacity-100 scale-100" leave-to-class="transform opacity-0 scale-95">
                                    <MenuItems class="absolute right-0 z-10 mt-2 w-48 origin-top-right rounded-md bg-white py-1 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                                        <MenuItem v-slot="{ active }">
                                            <a href="javascript:void(0)" :class="[active ? 'bg-gray-100' : '', 'block px-4 py-2 text-sm text-gray-700 text-start']" @click="copyLink(`${item.cdnUrl}/${item.file}`)">
                                                <font-awesome-icon icon="fa-solid fa-copy" class="mr-2"/> Copy link
                                            </a>
                                        </MenuItem>
                                        <MenuItem v-slot="{ active }">
                                            <a href="javascript:void(0)" :class="[active ? 'bg-gray-100' : '', 'block px-4 py-2 text-sm text-gray-700 text-start']" @click="moveToFeedback(item.id)">
                                                <font-awesome-icon icon="fa-solid fa-right-left" class="mr-2"/> Move to feedback
                                            </a>
                                        </MenuItem>
                                        <MenuItem v-slot="{ active }">
                                            <a href="javascript:void(0)" :class="[active ? 'bg-gray-100' : '', 'block px-4 py-2 text-sm text-gray-700 text-start']" @click="deleteAsset(item.id)">
                                                <font-awesome-icon icon="fa-solid fa-trash-can" class="mr-2"/> Delete
                                            </a>
                                        </MenuItem>
                                    </MenuItems>
                                </transition>
                            </Menu>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <DeleteComfirm 
        referer="asset"
        :show="showDelete" 
        @updateShow="showDelete = false" 
        @confirm="confirmDelete"/>
    </div>
</template>

<script setup>
import { ref } from 'vue'
import { Disclosure, DisclosureButton, DisclosurePanel, Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/vue'
import notify from '../../includes/notify';
import helper from '../../includes/helper';
import DeleteComfirm from '../DeleteComfirm.vue';

const props = defineProps({
    data: Array,
    meta: Object
})
const emit = defineEmits(['moveToFeedback','deleteAsset'])
let showDelete = ref(false)
let assetId = ref(null)

const copyLink = (link) => {
    helper._copyToClipboard(link)
    notify.notifyInfo('Link copied')
}

const moveToFeedback = (assetId) => {
    emit('moveToFeedback', {
        id: assetId,
        category: 'feedback'
    })
}

const deleteAsset = (id) => {
    showDelete.value = true
    assetId.value = id
}

const confirmDelete = () => {
    emit('deleteAsset', assetId.value)
}
</script>

<style>

</style>