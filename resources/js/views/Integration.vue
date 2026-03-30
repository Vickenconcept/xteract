<template>
    <div>
        <div class="grid grid-cols-12 gap-2">
            <div class="col-span-3 mb-2" v-for="(item,i) in providers" :key="i">
                <div class="block max-w-sm p-6 bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                    <img :src="item.thumbnail" :alt="item.name" class="w-28">
                    <div class="mb-2 mt-2 flex justify-between">
                        <h5 class="text-md font-bold tracking-tight text-gray-900 dark:text-white">
                            {{ item.name }}
                        </h5>
                        <span v-if="item.status == 'disconnected'" class="capitalize inline-flex items-center rounded-md bg-gray-50 px-2 py-1 text-xs font-medium text-gray-600 ring-1 ring-inset ring-gray-500/10">
                            {{item.status}}
                        </span>
                        <span v-else class="capitalize inline-flex items-center rounded-md bg-green-50 px-2 py-1 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-600/20">
                            {{item.status}}
                        </span>
                    </div>
                    <p class="font-normal text-gray-700 dark:text-gray-400 text-sm">
                        Sync audience contact data. Add people into your {{ item.name }} campaign lists. 
                        Segment website visitors as subscribers.
                    </p>
                    <div class="mt-3">
                        <button v-if="item.status === 'disconnected'" type="button" @click="showForm(item)" class="w-full rounded-md bg-black text-white hover:text-white focus:outline-none focus:ring-0 focus:ring-white focus:ring-offset-0 focus:ring-offset-gray-800 px-4 py-2 text-sm">
                            <font-awesome-icon icon="fa-solid fa-plus" class="mr-2"/>
                            Connect app
                        </button>
                        <button v-else type="button" @click="disconnectIntegration(item)" class="w-full rounded-md bg-pink-600 text-white hover:text-white focus:outline-none focus:ring-0 focus:ring-white focus:ring-offset-0 focus:ring-offset-gray-800 px-4 py-2 text-sm">
                            <font-awesome-icon icon="fa-solid fa-plug-circle-minus" class="mr-2"/>
                            Disconnect app
                        </button>
                    </div>
                </div>
            </div>
        </div>
        <IntegrationForm 
        :show="showModal" 
        :fields="currentFields"
        @saveIntegration="saveIntegration"
        @updateShowModal="toogleShowModal"/>
    </div>
</template>

<script setup>
import { ref, computed, getCurrentInstance, onMounted } from 'vue'
import { useIntegrationStore } from '../stores/integrationStore';
import integrationProviders from '../includes/integration-providers';
import IntegrationForm from '../components/IntegrationForm.vue';

const integrationStore = useIntegrationStore()
const integrations = computed(() => {
    return integrationStore.getIntegrations;
})
const internalInstance = getCurrentInstance();

let providers = ref(integrationProviders)
let currentFields = ref({})
let showModal = ref(false)

const showForm = (item) => {
    currentFields.value = item
    toogleShowModal()
}

const toogleShowModal = () => {
    showModal.value = !showModal.value
}

const updateProviders = (data) => {
    for(const [i, item] of providers.value.entries()){
        if(item.name === data.name){
            providers[i] = data
        }
    }
    return {integrations: JSON.stringify(providers.value)}
}

const fetchIntegrations = () => {
    internalInstance.appContext.config.globalProperties.$Progress.start()
    integrationStore.fetchIntegrations((res) => {
        if(res.status === 'success'){
            internalInstance.appContext.config.globalProperties.$Progress.finish()
        }else{
            internalInstance.appContext.config.globalProperties.$Progress.fail()
        }
        if(integrations.value.length) 
            providers.value = integrations.value;
    })
}

const saveIntegration = (data) => {
    internalInstance.appContext.config.globalProperties.$Progress.start()
    integrationStore.storeIntegration(updateProviders(data), (res) => {
        showModal.value = false
        fetchIntegrations()
        if(res.status === 'success'){
            internalInstance.appContext.config.globalProperties.$Progress.finish()
        }else{
            internalInstance.appContext.config.globalProperties.$Progress.fail()
        }
    })
}

const disconnectIntegration = (data) => {
    internalInstance.appContext.config.globalProperties.$Progress.start()
    integrationStore.disconnectIntegration(data.id, res => {
        fetchIntegrations()
        if(res.status === 'success'){
            internalInstance.appContext.config.globalProperties.$Progress.finish()
        }else{
            internalInstance.appContext.config.globalProperties.$Progress.fail()
        }
    })
}



onMounted(() => {
    fetchIntegrations()
})
</script>

<style>

</style>