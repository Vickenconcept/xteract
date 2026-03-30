<template>
    <div class="mt-4">
        <div class="p-5 bg-white border border-gray-200 rounded-lg shadow">
            <div class="mb-4 flex justify-between">
                <div class="text-lg font-semibold">Audience ({{ audiences.meta?.total || 0 }})</div>
                <div class="flex gap-2">
                    <button type="button" @click="exportAudience" class="rounded-md bg-[#F5F5F5] text-[#787878] hover:text-[#787878] focus:outline-none focus:ring-0 focus:ring-white focus:ring-offset-0 focus:ring-offset-gray-800 px-4 py-2 text-sm">
                        <font-awesome-icon icon="fa-solid fa-file-csv" class="mr-1"/>
                        Export to CSV
                    </button>
                    <button type="button" @click="exportAudienceToESP" class="rounded-md bg-black text-white hover:text-white focus:outline-none focus:ring-0 focus:ring-white focus:ring-offset-0 focus:ring-offset-gray-800 px-4 py-2 text-sm">
                        <font-awesome-icon icon="fa-regular fa-envelope" class="mr-1"/>
                        Export to ESP
                    </button>
                </div>
            </div>
            <hr>
            <div class="mt-40" v-if="loader == 3">
                <div class="text-center">
                    <font-awesome-icon icon="fa-solid fa-user-group" class="text-7xl"/>
                </div>
                <p class="text-center pt-4">You don't have any audience added yet.</p>
            </div>

            <div class="mt-10" v-else-if="loader == 2">
                <AudienceList 
                :data="audiences.data" 
                :meta="audiences.meta"
                @paginate="paginate"
                @deleteAudience="deleteAudience"/>
            </div>
        </div>

        <AudienceESPExport 
        :show="showEspExport" 
        @updateShow="showEspExport = false"
        @confirm="exportESP"/>
    </div>
</template>

<script setup>
import { ref, computed, onMounted, getCurrentInstance } from 'vue'
import { useFlowStore } from '../stores/flowStore';
import AudienceList from '../components/flow/AudienceList.vue';
import AudienceESPExport from '../components/flow/AudienceESPExport.vue';

const internalInstance = getCurrentInstance();
const flowStore = useFlowStore()
const audiences = computed(() => flowStore.getAudience)

let loader = ref(0)
let showEspExport = ref(false)

const getAudience = () => {
    loader.value = 1
    internalInstance.appContext.config.globalProperties.$Progress.start()
    flowStore.fetchAudience({
        source: 'list',
    }, (res) => {
        if(res.status == 'success'){
            internalInstance.appContext.config.globalProperties.$Progress.finish()
            if(res.data.data.length){
                loader.value = 2
            }else{
                loader.value = 3
            }
        }else {
            internalInstance.appContext.config.globalProperties.$Progress.fail()
        }
    })
}

const deleteAudience = id => {
    internalInstance.appContext.config.globalProperties.$Progress.start()
    flowStore.deleteAudience(id, res => {
        if(res.status == 'success'){
            internalInstance.appContext.config.globalProperties.$Progress.finish()
            flowStore.fetchAudience({
                source: 'list',
            }, () => {})
        }else {
            internalInstance.appContext.config.globalProperties.$Progress.fail()
        }
    })
}

const exportAudience = () => {
    if(!audiences.value.data.length) return;
    internalInstance.appContext.config.globalProperties.$Progress.start()
    flowStore.exportAudience(res => {
        if(res.status == 'success'){
            internalInstance.appContext.config.globalProperties.$Progress.finish()
            let blob = new Blob([res.data]);
            let link = document.createElement('a');
            link.href = window.URL.createObjectURL(blob);            
            link.download = `audience.csv`;
            link.click();
        }else {
            internalInstance.appContext.config.globalProperties.$Progress.fail()
        }
    })
}

const exportAudienceToESP = () => {
    showEspExport.value = true;
}

const exportESP = (provider) => {
    if(!audiences.value.data.length) return;
    internalInstance.appContext.config.globalProperties.$Progress.start()
    flowStore.exportAudienceToEsp({
        'provider': provider,
        'exportType': 'all',
        'audienceIds': [],
        'startDate': null,
        'endDate': null
    }, res => {
        if(res.status == 'success'){
            internalInstance.appContext.config.globalProperties.$Progress.finish()
        }else {
            internalInstance.appContext.config.globalProperties.$Progress.fail()
        }
    })
}

const paginate = url => {
    flowStore.paginateAudience(url)
}

onMounted(() => {
    getAudience()
})
</script>

<style>

</style>