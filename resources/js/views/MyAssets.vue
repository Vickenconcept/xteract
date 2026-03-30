<template>
    <div class="mt-2">
        <div class="p-5 bg-white border border-gray-200 rounded-lg shadow">
            <div class="flex justify-between mb-4">
                <h1 class="text-xl font-semibold">Media Library ({{ assetLibrary.meta?.totalAsset || 0 }})</h1>
                <div>
                    <button type="button" @click="upload" class="w-full rounded-md bg-black text-white hover:text-white focus:outline-none focus:ring-0 focus:ring-white focus:ring-offset-0 focus:ring-offset-gray-800 px-4 py-2 text-sm">
                        <font-awesome-icon icon="fa-solid fa-arrow-up-from-bracket" class="mr-1"/>
                        Upload media
                    </button>
                </div>
            </div>
            <hr>
            <div class="mt-40" v-if="loader == 3">
                <div class="text-center">
                    <font-awesome-icon icon="fa-regular fa-image" class="text-7xl"/>
                </div>
                <p class="text-center pt-4">You don't have any uploaded media asset yet.</p>
            </div>
            <div class="mt-10 space-y-4" v-else-if="loader == 2">
                <AssetLibrary 
                :data="assetLibrary.data" 
                :meta="assetLibrary.meta" 
                @moveToFeedback="updateCategory"
                @deleteAsset="deleteAsset"/>
                <hr>
                <FeedbackLibrary 
                :data="feedbackLibrary.data" 
                :meta="feedbackLibrary.meta"
                @moveToAsset="updateCategory"
                @deleteAsset="deleteAsset"/>
            </div>
        </div>
        <UploadModal :show="showModal" @updateShow="showModal = false"/>
    </div>
</template>

<script setup>
import { ref, computed, onMounted, getCurrentInstance } from 'vue'
import { useMyAssetStore } from '../stores/assetStore';
import UploadModal from '../components/my-assets/UploadModal.vue';
import AssetLibrary from '../components/my-assets/AssetLibrary.vue';
import FeedbackLibrary from '../components/my-assets/FeedbackLibrary.vue';

const assetStore = useMyAssetStore()
const assetLibrary = computed(() => assetStore.getAssetLibrary)
const feedbackLibrary = computed(() => assetStore.getFeedbackLibrary)
const internalInstance = getCurrentInstance();

let showModal = ref(false)
let loader = ref(0)

const upload = () => {
    showModal.value = true
}

const getAssetLibrary = () => {
    loader.value = 1
    internalInstance.appContext.config.globalProperties.$Progress.start()
    assetStore.fetchAssets('asset', res => {
        if(res.status === 'success'){
            internalInstance.appContext.config.globalProperties.$Progress.finish()
            if(res.data.data.length){
                loader.value = 2
            }else{
                loader.value = 3
            }
            assetStore.fetchAssets('feedback', callback => {})
        }else{
            internalInstance.appContext.config.globalProperties.$Progress.fail()
            loader.value = 3
        }
    })
}

const updateCategory = (data) => {
    internalInstance.appContext.config.globalProperties.$Progress.start()
    assetStore.moveAsset(data, res => {
        if(res.status === 'success'){
            internalInstance.appContext.config.globalProperties.$Progress.finish()
            assetStore.fetchAssets('asset', callback => {})
            assetStore.fetchAssets('feedback', callback => {})  
        }else{
            internalInstance.appContext.config.globalProperties.$Progress.fail()
        }
    })
}

const deleteAsset = (id) => {
    internalInstance.appContext.config.globalProperties.$Progress.start()
    assetStore.deleteAsset(id, res => {
        if(res.status === 'success'){
            internalInstance.appContext.config.globalProperties.$Progress.finish()
            assetStore.fetchAssets('asset', callback => {})
            assetStore.fetchAssets('feedback', callback => {})  
        }else{
            internalInstance.appContext.config.globalProperties.$Progress.fail()
        }
    })
}

onMounted(() => getAssetLibrary())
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