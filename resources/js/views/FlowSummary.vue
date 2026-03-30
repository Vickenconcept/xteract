<template>
    <div>
        <div class="grid grid-cols-12 gap-3">
            <div class="col-span-3">
                <div class="block max-w-sm p-5 bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                    <div class="flex justify-between font-normal text-grey-900">
                        <div>
                            <div class="bg-[#F3E1FF] p-2 rounded">
                                <font-awesome-icon icon="fa-solid fa-eye" class="text-[#BA78EA] w-6 h-6"/>
                            </div>
                        </div>
                        <div class="text-lg pt-2">
                            Total Views
                        </div>
                    </div>
                    <div class="mt-4 font-bold text-2xl text-[#ED7FB5] text-end">{{ flowSummary.views }}</div>
                </div>
            </div>
            <div class="col-span-3">
                <div class="block max-w-sm p-5 bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                    <div class="flex justify-between font-normal text-grey-900">
                        <div>
                            <div class="bg-[#F3E1FF] p-2 rounded">
                                <font-awesome-icon icon="fa-solid fa-arrow-pointer" class="text-[#BA78EA] w-6 h-6"/>
                            </div>
                        </div>
                        <div class="text-lg pt-2">
                            Total Clicks
                        </div>
                    </div>
                    <div class="mt-4 font-bold text-2xl text-[#ED7FB5] text-end">{{ flowSummary.clicks }}</div>
                </div>
            </div>
            <div class="col-span-3">
                <div class="block max-w-sm p-5 bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                    <div class="flex justify-between font-normal text-grey-900">
                        <div>
                            <div class="bg-[#F3E1FF] p-2 rounded">
                                <font-awesome-icon icon="fa-solid fa-user-group" class="text-[#BA78EA] w-6 h-6"/>
                            </div>
                        </div>
                        <div class="text-lg pt-2">
                            Total Audience
                        </div>
                    </div>
                    <div class="mt-4 font-bold text-2xl text-[#ED7FB5] text-end">{{ flowSummary.audience }}</div>
                </div>
            </div>
            <div class="col-span-3">
                <div class="block max-w-sm p-5 bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                    <div class="flex justify-between font-normal text-grey-900">
                        <div>
                            <div class="bg-[#F3E1FF] p-2 rounded">
                                <font-awesome-icon icon="fa-regular fa-thumbs-up" class="text-[#BA78EA] w-6 h-6"/>
                            </div>
                        </div>
                        <div class="text-lg pt-2">
                            Conversion(CTR)
                        </div>
                    </div>
                    <div class="mt-4 font-bold text-2xl text-[#ED7FB5] text-end">{{ flowSummary.conversion }}%</div>
                </div>
            </div>
        </div>

        <div class="grid grid-cols-12 gap-3 mt-6">
            <div class="col-span-4">
                <SummaryFlowPreview :options="flowSummary" @saveChanges="saveChanges" @delete="deleteFlow" />
            </div>
            <div class="col-span-4">
                <SummaryDetails :options="flowSummary" :widgets="widgetOptions.data" @saveChanges="saveChanges"/>
            </div>
            <div class="col-span-4">
                <SummaryDisplayOption :options="flowSummary" @saveChanges="saveChanges" />
            </div>
            <div class="col-span-3">
                <!-- <SummaryAudience :totalAudience="flowSummary.audience" :audience="audiences.data" @deleteAudience="deleteAudience" /> -->
            </div>
        </div>
    </div>
</template>

<script setup>
import { computed, onMounted, getCurrentInstance } from 'vue'
import { useRoute, useRouter } from 'vue-router';
import { useFlowStore } from '../stores/flowStore';
import { useWidgetStore } from '../stores/widgetStore';
import SummaryDisplayOption from '../components/flow/SummaryDisplayOption.vue';
import SummaryDetails from '../components/flow/SummaryDetails.vue';
import SummaryFlowPreview from '../components/flow/SummaryFlowPreview.vue';
import SummaryAudience from '../components/flow/SummaryAudience.vue';

const route = useRoute()
const router = useRouter()
const flowStore = useFlowStore()
const flowSummary = computed(() => flowStore.getFlowSummary)
const audiences = computed(() => flowStore.getAudience)
const widgetStore = useWidgetStore()
const widgetOptions = computed(() => widgetStore.getWidgetOptions)
const internalInstance = getCurrentInstance();

const saveChanges = (payload) => {
    internalInstance.appContext.config.globalProperties.$Progress.start()
    flowStore.updateFlow(payload, res => {
        if(res.status == 'success'){
            internalInstance.appContext.config.globalProperties.$Progress.finish()
            flowStore.showFlow(route.params.flowId, () => {})
        }else {
            internalInstance.appContext.config.globalProperties.$Progress.fail()
        }
    })
}

const deleteFlow = () => {
    internalInstance.appContext.config.globalProperties.$Progress.start()
    flowStore.deleteFlow(route.params.flowId, res => {
        if(res.status == 'success'){
            internalInstance.appContext.config.globalProperties.$Progress.finish()
            router.push({
                name: 'Dashboard'
            })
        }else {
            internalInstance.appContext.config.globalProperties.$Progress.fail()
        }
    })
}

const getAudience = () => {
    flowStore.fetchAudience({
        source: 'summary',
        fid: route.params.flowId
    }, () => {})
}

const deleteAudience = id => {
    internalInstance.appContext.config.globalProperties.$Progress.start()
    flowStore.deleteAudience(id, res => {
        if(res.status == 'success'){
            internalInstance.appContext.config.globalProperties.$Progress.finish()
            getAudience()
        }else {
            internalInstance.appContext.config.globalProperties.$Progress.fail()
        }
    })
}

onMounted(() => {
    flowStore.showFlow(route.params.flowId, () => {})
    widgetStore.fetchWidgetOptions(() => {})
    getAudience()
})
</script>

<style>

</style>