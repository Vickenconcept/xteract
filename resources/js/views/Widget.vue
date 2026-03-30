<template>
    <div class="mt-2">
        <div class="p-5 bg-white border border-gray-200 rounded-lg shadow">
            <div class="mb-4 flex justify-between">
                <h1 class="text-lg font-semibold">Widgets ({{widgets.meta.totalWidgets}})</h1>
                <div>
                    <button type="button" @click="setItem('create')" class="w-full rounded-md bg-black text-white hover:text-white focus:outline-none focus:ring-0 focus:ring-white focus:ring-offset-0 focus:ring-offset-gray-800 px-4 py-2 text-sm">
                        <font-awesome-icon icon="fa-solid fa-plus" class="mr-1"/>
                        Create widget
                    </button>
                </div>
            </div>
            <hr>
            <div class="mt-40" v-if="loader == 3">
                <div class="text-center">
                    <font-awesome-icon icon="fa-solid fa-code" class="text-7xl"/>
                </div>
                <p class="text-center pt-4">You don't have any widget created yet.</p>
            </div>
            <div class="mt-10" v-else-if="loader == 2">
                <WidgetList 
                :data="widgets.data" 
                :meta="widgets.meta"
                :assetData="assetLibrary.data"
                :assetMeta="assetLibrary.meta"
                :flowList="flows.data"/>
            </div>
        </div>

        <WidgetForm 
        :show="showModal" 
        :data="model"
        :assetData="assetLibrary.data"
        :assetMeta="assetLibrary.meta"
        :flowList="flows.data"
        @updateShow="showModal = false"
        @saveWidget="saveWidget"/>
    </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, getCurrentInstance } from 'vue'
import { useMyAssetStore } from '../stores/assetStore';
import { useWidgetStore } from '../stores/widgetStore';
import { useFlowStore } from '../stores/flowStore';
import WidgetForm from '../components/widget/WidgetForm.vue';
import WidgetList from '../components/widget/WidgetList.vue';

const internalInstance = getCurrentInstance();
const widgetStore = useWidgetStore()
const assetStore = useMyAssetStore()
const flowStore = useFlowStore()
const assetLibrary = computed(() => assetStore.getAssetLibrary)
const widgets = computed(() => widgetStore.getWidgets)
const flows = computed(() => flowStore.getFlows)

let showModal = ref(false)
let loader = ref(0)
let model = reactive({
    id: null,
    name: '',
    website: '',
    layout: 'circle',
    layoutHeight: 100,
    layoutWidth: 100,
    logo: null,
    appId: null,
    flowId: '',
    action: ''
})

const setItem = (action) => {
    model.action = action
    showModal.value = true
}

const saveWidget = (data) => {
    model.id = data.id
    model.name = data.name
    model.website = data.website
    model.layout = data.layout
    model.layoutHeight = data.layoutHeight
    model.layoutWidth = data.layoutWidth
    model.logo = data.logo
    model.flowId = data.flowId

    if(model.action === 'create'){
        createWidget()
    }
}

const getWidgets = () => {
    loader.value = 1
    internalInstance.appContext.config.globalProperties.$Progress.start()
    widgetStore.fetchWidgets(res => {
        if(res.status === 'success'){
            internalInstance.appContext.config.globalProperties.$Progress.finish()
            if(res.data.data.length){
                loader.value = 2
            }else{
                loader.value = 3
            }
        }else{
            internalInstance.appContext.config.globalProperties.$Progress.fail()
            loader.value = 3
        }
    })
}

const createWidget = () => {
    internalInstance.appContext.config.globalProperties.$Progress.start()
    widgetStore.storeWidget(model, res => {
        if(res.status === 'success'){
            internalInstance.appContext.config.globalProperties.$Progress.finish()
            
            widgetStore.fetchWidgets(res => {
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
            
            showModal.value = false
            model.id = null
            model.name = ''
            model.website = ''
            model.layout = 'circle'
            model.layoutHeight = 100
            model.layoutWidth = 100
            model.logo = ''
            model.action = ''
        }else{
            internalInstance.appContext.config.globalProperties.$Progress.fail()
        }
    })
}   

onMounted(() => {
    assetStore.fetchAssets('asset', () => {})
    getWidgets()
    flowStore.fetchFlows('select', () => {})
})
</script>

<style>

</style>