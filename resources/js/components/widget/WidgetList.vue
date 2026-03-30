<template>
    <div>
        <div class="grid grid-cols-12 gap-3">
            <div class="col-span-4 mb-2" v-for="(item,i) in data" :key="i">
                <div class="block max-w-sm p-5 bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                    <div class="flex justify-between">
                        <div class="font-semibold text-lg">
                            {{ item.name }}
                        </div>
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
                                            <a href="javascript:void(0)" :class="[active ? 'bg-gray-100' : '', 'block px-4 py-2 text-sm text-gray-700']" @click="copyCode(helper._constructWidgetCode(item.appId))">
                                                <font-awesome-icon icon="fa-solid fa-copy" class="mr-2"/> Copy
                                            </a>
                                        </MenuItem>
                                        <MenuItem v-slot="{ active }">
                                            <a href="javascript:void(0)" :class="[active ? 'bg-gray-100' : '', 'block px-4 py-2 text-sm text-gray-700']" @click="editWidget(item)">
                                                <font-awesome-icon icon="fa-solid fa-pen-to-square" class="mr-2"/> Edit
                                            </a>
                                        </MenuItem>
                                        <MenuItem v-slot="{ active }">
                                            <a href="javascript:void(0)" :class="[active ? 'bg-gray-100' : '', 'block px-4 py-2 text-sm text-gray-700']" @click="deleteWidget(item.id)">
                                                <font-awesome-icon icon="fa-solid fa-trash-can" class="mr-2"/> Delete
                                            </a>
                                        </MenuItem>
                                    </MenuItems>
                                </transition>
                            </Menu>
                        </div>
                    </div>
                    <div class="mt-4">
                        <textarea rows="4" 
                        class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                        disabled>{{ helper._constructWidgetCode(item.appId) }}</textarea>
                        <p class="text-gray-500 text-sm mt-2">Paste code in the FOOTER section of your website.</p>
                    </div>
                </div>
            </div>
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

        <WidgetForm 
        :show="showModal" 
        :data="model"
        :assetData="assetData"
        :assetMeta="assetMeta"
        :flowList="flowList"
        @updateShow="showModal = false"
        @saveWidget="saveWidget" />

        <DeleteComfirm 
        referer="widget"
        :show="showDelete" 
        @updateShow="showDelete = false" 
        @confirm="confirmDelete"/>
    </div>
</template>

<script setup>
import { ref, getCurrentInstance } from 'vue'
import { useWidgetStore } from '../../stores/widgetStore';
import { Disclosure, DisclosureButton, DisclosurePanel, Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/vue'
import WidgetForm from './WidgetForm.vue';
import DeleteComfirm from '../DeleteComfirm.vue';
import helper from '../../includes/helper';
import notify from '../../includes/notify';

const props = defineProps({
    data: Array,
    meta: Object,
    assetData: Array,
    assetMeta: Object,
    flowList: Array
})
const emit = defineEmits(['editWidget'])
const internalInstance = getCurrentInstance();
const widgetStore = useWidgetStore()

let model = ref({
    id: null,
    name: '',
    website: '',
    layout: 'circle',
    layoutHeight: 100,
    layoutWidth: 100,
    logo: null,
    appId: null,
    flowId: ''
})
let showModal = ref(false)
let showDelete = ref(false)

const copyCode = (code) => {
    helper._copyToClipboard(code)
    notify.notifyInfo('Link copied')
}

const editWidget = (data) => {
    model.value = data
    showModal.value = true
}

const deleteWidget = (id) => {
    model.value.id = id
    showDelete.value = true
}

const saveWidget = (data) => {
    model.value.id = data.id
    model.value.name = data.name
    model.value.website = data.website
    model.value.layout = data.layout
    model.value.layoutHeight = data.layoutHeight
    model.value.layoutWidth = data.layoutWidth
    model.value.logo = data.logo
    model.value.flowId = data.flowId
    updateWidget()
}

const updateWidget = () => {
    internalInstance.appContext.config.globalProperties.$Progress.start()
    widgetStore.updateWidget(model.value, res => {
        if(res.status === 'success'){
            internalInstance.appContext.config.globalProperties.$Progress.finish()
            widgetStore.fetchWidgets(() => {}) 
            showModal.value = false
            model.value.id = null
            model.value.name = ''
            model.value.website = ''
            model.value.layout = 'circle'
            model.value.layoutHeight = 100
            model.value.layoutWidth = 100
            model.value.logo = ''
            model.value.flowId = ''
        }else{
            internalInstance.appContext.config.globalProperties.$Progress.fail()
        }
    })
}

const confirmDelete = (id) => {
    internalInstance.appContext.config.globalProperties.$Progress.start()
    widgetStore.deleteWidget(model.value.id, res => {
        if(res.status === 'success'){
            internalInstance.appContext.config.globalProperties.$Progress.finish()
            widgetStore.fetchWidgets(() => {}) 
        }else{
            internalInstance.appContext.config.globalProperties.$Progress.fail()
        }
    })
}

const paginate = (ev, link) => {
    ev.preventDefault();
    if(!link.url || link.active) return;

    widgetStore.paginateWidgets(link.url)
}
</script>

<style>

</style>