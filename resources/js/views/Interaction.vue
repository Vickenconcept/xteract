<template>
    <div class="mt-4">
        <div class="p-5 bg-white border border-gray-200 rounded-lg shadow">
            <div class="mb-4 flex justify-between">
                <div class="text-xl font-semibold">Interactions ({{ interactions.meta?.total || 0 }})</div>
                <div>
                    <button type="button" @click="exportInteraction" class="w-full rounded-md bg-black text-white hover:text-white focus:outline-none focus:ring-0 focus:ring-white focus:ring-offset-0 focus:ring-offset-gray-800 px-4 py-2 text-sm">
                        <font-awesome-icon icon="fa-solid fa-file-csv" class="mr-1"/>
                        Export to CSV
                    </button>
                </div>
            </div>
            <hr>
            <div class="mt-40" v-if="loader == 3">
                <div class="text-center">
                    <font-awesome-icon icon="fa-regular fa-message" class="text-7xl"/>
                </div>
                <p class="text-center pt-4">You don't have any interactions added yet.</p>
            </div>

            <div class="mt-6" v-else-if="loader == 2">
                <InteractionList 
                :data="interactions.data" 
                :meta="interactions.meta"
                @paginate="paginate"
                @deleteInteraction="deleteInteraction"
                @confirmReply="confirmReply"/>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, computed, onMounted, getCurrentInstance } from 'vue'
import { useRoute } from 'vue-router';
import { useInteractionStore } from '../stores/interactionStore';
import InteractionList from '../components/flow/InteractionList.vue';

const route = useRoute()
const internalInstance = getCurrentInstance();
const interactionStore = useInteractionStore();
const interactions = computed(() => interactionStore.getInteraction)

let loader = ref(0)

const getInteractions = () => {
    loader.value = 1
    internalInstance.appContext.config.globalProperties.$Progress.start()
    interactionStore.fetchInteraction(route.params.flowId, (res) => {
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

const deleteInteraction = id => {
    internalInstance.appContext.config.globalProperties.$Progress.start()
    interactionStore.deleteInteraction(id, res => {
        if(res.status == 'success'){
            internalInstance.appContext.config.globalProperties.$Progress.finish()
            interactionStore.fetchInteraction(route.params.flowId, () => {})
        }else {
            internalInstance.appContext.config.globalProperties.$Progress.fail()
        }
    })
}

const confirmReply = replyPayload => {
    internalInstance.appContext.config.globalProperties.$Progress.start()
    interactionStore.replyInteraction(replyPayload, () => {})
}

const exportInteraction = () => {
    if(!interactions.value.data.length) return;
    internalInstance.appContext.config.globalProperties.$Progress.start()
    interactionStore.exportInteraction(route.params.flowId, res => {
        if(res.status == 'success'){
            internalInstance.appContext.config.globalProperties.$Progress.finish()
            let blob = new Blob([res.data]);
            let link = document.createElement('a');
            link.href = window.URL.createObjectURL(blob);            
            link.download = `interactions.csv`;
            link.click();
        }else {
            internalInstance.appContext.config.globalProperties.$Progress.fail()
        }
    })
}

const paginate = url => {
    interactionStore.paginateInteraction(url)
}

onMounted(() => {
    getInteractions()
})
</script>

<style>

</style>