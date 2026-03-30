<template>
    <div class="mt-6">
        <div class="p-5 bg-white border border-gray-200 rounded-lg shadow">
            <h2 class="text-lg mb-2 font-semibold">My Interfaces</h2>
            <hr>
            <div class="relative mt-2">
                <table class="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                    <thead class="text-xs text-gray-700 uppercase bg-[#F3E1FF] dark:bg-indigo-700 dark:text-gray-400">
                        <tr>
                            <th scope="col" class="px-6 py-3">
                                Name
                            </th>
                            <th scope="col" class="px-6 py-3">
                                Views
                            </th>
                            <th scope="col" class="px-6 py-3">
                                Clicks
                            </th>
                            <th scope="col" class="px-6 py-3">
                                Conversion
                            </th>
                            <th scope="col" class="px-6 py-3">
                                Widget
                            </th>
                            <th scope="col" class="px-6 py-3">
                                Status
                            </th>
                            <th scope="col" class="px-6 py-3"></th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="item in data" :key="item.id"
                            class="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                            <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                                {{item.name}}
                            </th>
                            <td class="px-6 py-4">
                                {{item.views}}
                            </td>
                            <td class="px-6 py-4">
                                {{item.clicks}}
                            </td>
                            <td class="px-6 py-4">
                                {{ item.clicks > 0 || item.views > 0 ? ((item.clicks / item.views) * 100).toFixed(2) : 0.00 }}%
                            </td>
                            <td class="px-6 py-4">
                                {{!item.widget_id ? 'Not assgined' : 'Assigned'}}
                            </td>
                            <td class="px-6 py-4">
                                {{item.published ? 'Published' : 'Draft'}}
                            </td>
                            <td class="px-6 py-4">
                                <Menu as="div" class="relative ml-3">
                                    <div>
                                        <MenuButton class="relative flex max-w-xs py-2 px-2 items-center rounded-full bg-[#F5F5F5] text-sm focus:outline-none focus:ring-0 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-800">
                                            <span class="absolute -inset-1.5" />
                                            <span class="sr-only">Open user menu</span>
                                            <font-awesome-icon icon="fa-solid fa-ellipsis-vertical" class="text-[#787878] w-4 h-4" />
                                        </MenuButton>
                                    </div>
                                    <transition enter-active-class="transition ease-out duration-100" enter-from-class="transform opacity-0 scale-95" enter-to-class="transform opacity-100 scale-100" leave-active-class="transition ease-in duration-75" leave-from-class="transform opacity-100 scale-100" leave-to-class="transform opacity-0 scale-95">
                                        <MenuItems class="absolute right-0 mt-2 w-40 z-10 origin-top-right rounded-md bg-white py-1 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                                            <MenuItem v-slot="{ active }">
                                                <router-link :to="{name: 'FlowSummary', params: {flowId: item.id}}" :class="[active ? 'bg-gray-100' : '', 'block px-4 py-2 text-sm text-gray-700']">
                                                    <font-awesome-icon icon="fa-solid fa-sliders" class="mr-2"/> Summary
                                                </router-link>
                                            </MenuItem>
                                            <MenuItem v-slot="{ active }">
                                                <router-link :to="{name: 'Interaction', params: {flowId: item.id}}" :class="[active ? 'bg-gray-100' : '', 'block px-4 py-2 text-sm text-gray-700']">
                                                    <font-awesome-icon icon="fa-regular fa-message" class="mr-2"/> interactions
                                                </router-link>
                                            </MenuItem>
                                            <MenuItem v-slot="{ active }">
                                                <a :href="`/${item.url_tag}`" target="_blank" :class="[active ? 'bg-gray-100' : '', 'block px-4 py-2 text-sm text-gray-700']">
                                                    <font-awesome-icon icon="fa-solid fa-display" class="mr-2"/> Preview
                                                </a>
                                            </MenuItem>
                                            <MenuItem v-slot="{ active }">
                                                <a href="javascript:void(0)" :class="[active ? 'bg-gray-100' : '', 'block px-4 py-2 text-sm text-gray-700']" @click="setData(item, 'share')">
                                                    <font-awesome-icon icon="fa-solid fa-share" class="mr-2"/> Share
                                                </a>
                                            </MenuItem>
                                            <MenuItem v-slot="{ active }">
                                                <a href="javascript:void(0)" :class="[active ? 'bg-gray-100' : '', 'block px-4 py-2 text-sm text-gray-700']" @click="duplicateFlow(item.id)">
                                                    <font-awesome-icon icon="fa-solid fa-copy" class="mr-2"/> Duplicate
                                                </a>
                                            </MenuItem>
                                            <MenuItem v-slot="{ active }">
                                                <router-link :to="{name: 'FlowEdit', params: {id: item.id}}" :class="[active ? 'bg-gray-100' : '', 'block px-4 py-2 text-sm text-gray-700']">
                                                    <font-awesome-icon icon="fa-solid fa-pen-to-square" class="mr-2"/> Edit
                                                </router-link>
                                            </MenuItem>
                                            <MenuItem v-slot="{ active }">
                                                <a href="javascript:void(0)" :class="[active ? 'bg-gray-100' : '', 'block px-4 py-2 text-sm text-gray-700']" @click="setData(item, 'delete')">
                                                    <font-awesome-icon icon="fa-solid fa-trash-can" class="mr-2"/> Delete
                                                </a>
                                            </MenuItem>
                                        </MenuItems>
                                    </transition>
                                </Menu>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <!-- Pagination -->
            <div class="mt-6" v-if="data.length">
                <nav class="isolate inline-flex -space-x-px rounded-md shadow-sm" aria-label="Pagination">
                    <a 
                    v-for="(link, i) of meta.links" 
                    :key="i"
                    :disabled="!link.url"
                    href="#"
                    @click="paginate($event,link)"
                    aria-current="page"
                    class="relative inline-flex items-center px-4 py-2 border text-sm
                    font-medium whitespace-nowrap"
                    :class="[
                        link.active 
                        ? 'z-10 bg-indigo-50 border-indigo-500 text-indigo-600' 
                        : 'bg-white border-gray-300 text-gray-500 hover:bg-gray-50',
                        i === 0 ? 'rounded-l-md' : '',
                        i === meta.links.length - 1 ? 'rounded-r-md' : '',
                    ]"
                    v-html="link.label"
                    >
                    </a>
                </nav>
            </div>
        </div>
        <FlowShareModal 
        :show="showShare"
        :flow="flow"
        @updateShow="showShare = false" />

        <DeleteComfirm
        referer="flow"
        :show="showDelete"
        @updateShow="showDelete = false"
        @confirm="deleteFlow"/>
    </div>
</template>

<script setup>
import { ref } from 'vue'
import { Disclosure, DisclosureButton, DisclosurePanel, Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/vue'
import DeleteComfirm from './DeleteComfirm.vue'
import FlowShareModal from './FlowShareModal.vue'

const props = defineProps({
    data: Array,
    meta: Object
})
const emit = defineEmits(['paginate','duplicate','delete'])

let showDelete = ref(false)
let showShare = ref(false)
let flowId = ref(null)
let flow = ref({})

const setData = (data, source) => {
    flowId.value = data.id
    flow.value = data

    if(source == 'delete')
        showDelete.value = true
    else if(source == 'share')
        showShare.value = true
}

const duplicateFlow = (id) => {
    emit('duplicate', id)
}

const deleteFlow = () => {
    emit('delete', flowId.value)
}

const paginate = (ev, link) => {
    ev.preventDefault();
    if(!link.url || link.active) return;

    emit('paginate', link.url)
}
</script>

<style>

</style>