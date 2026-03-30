<template>
    <TransitionRoot as="template" :show="open">
        <Dialog class="relative" style="z-index: 3000" @close="open = false">
            <TransitionChild as="template" enter="ease-out duration-300" enter-from="opacity-0" enter-to="opacity-100" leave="ease-in duration-200" leave-from="opacity-100" leave-to="opacity-0">
                <div class="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" />
            </TransitionChild>
            <div class="fixed inset-0 z-10 w-screen overflow-y-auto">
                <div class="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
                    <TransitionChild as="template" enter="ease-out duration-300" enter-from="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95" enter-to="opacity-100 translate-y-0 sm:scale-100" leave="ease-in duration-200" leave-from="opacity-100 translate-y-0 sm:scale-100" leave-to="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95">
                        <DialogPanel class="relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-5xl">
                            <div class="bg-white px-4 pb-4 pt-5 sm:p-10 sm:pb-10">
                                <div>
                                    <form @submit.prevent="generateVideoScript" class="">
                                        <div class="md:flex justify-center gap-2">
                                            <div class="">
                                                <input v-model="model.topic" type="text" class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:text-sm sm:leading-6"
                                                placeholder="Enter topic to generate content"
                                                required=""/>
                                            </div>
                                            <button type="submit" class="rounded-md bg-black text-white hover:text-white focus:outline-none focus:ring-0 focus:ring-white focus:ring-offset-0 focus:ring-offset-gray-800 px-4 py-2 text-sm">
                                                Generate
                                            </button>
                                        </div>
                                    </form>
                                </div>
                                <div v-if="model.contentLoader == 0">
                                    <p class="text-center mt-28">
                                        <font-awesome-icon icon="fa-solid fa-lightbulb" class="mr-1 text-yellow-300"/>
                                        Use the search field to generate post for your Idea.
                                    </p>
                                </div>
                                <div v-else-if="model.contentLoader == 2" class="mt-8">
                                    <div>
                                        <label for="video-script" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Video script</label>
                                        <textarea v-model="model.scriptContent" id="video-script" rows="7" class="block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-pink-300 focus:border-pink-300 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Leave a comment..."></textarea>
                                    </div>
                                    <div class="mt-6 flex justify-center">
                                        <button @click="getAiActors" type="button" class="rounded-md bg-black text-white hover:text-white focus:outline-none focus:ring-0 focus:ring-white focus:ring-offset-0 focus:ring-offset-gray-800 px-4 py-2 text-sm" :disabled="model.actorLoader == 1">
                                            Load actors
                                        </button>
                                    </div>
                                    <div class="mt-10 lg:mx-40" v-if="actors.items.length">
                                        <div class="flex justify-between">
                                            <label for="video-actors" class="block text-sm font-medium text-gray-900 dark:text-white pt-2">Select actor</label>
                                            <div>
                                                <el-tooltip
                                                    class="box-item"
                                                    effect="dark"
                                                    content="Previous"
                                                    placement="top"
                                                >
                                                    <button class="bg-gray-600 hover:bg-gray-700 py-1 px-2 text-white mr-1 rounded-md"
                                                        @click="paginateActor(actors.prevPage)" 
                                                        :disabled="!actors.prevPage"
                                                    >
                                                        <font-awesome-icon icon="fa-solid fa-arrow-left"/>
                                                    </button>
                                                </el-tooltip>
                                                <el-tooltip
                                                    class="box-item"
                                                    effect="dark"
                                                    content="Next"
                                                    placement="top"
                                                >
                                                    <button class="bg-gray-600 hover:bg-gray-700 py-1 px-2 text-white rounded-md"
                                                        @click="paginateActor(actors.nextPage)" 
                                                        :disabled="!actors.nextPage"
                                                    >
                                                        <font-awesome-icon icon="fa-solid fa-arrow-right"/>
                                                    </button>
                                                </el-tooltip>
                                            </div>
                                        </div>
                                        <div class="mt-3">
                                            <div class="grid grid-cols-10 space-x-2 border border-2 p-3 rounded-md">
                                                <div class="col-span-2 mb-2 cursor-pointer" v-for="(item,i) in actors.items" :key="i">
                                                    <div @click="selectActor(item)">
                                                        <img
                                                            class="w-30 h-30 rounded border" 
                                                            :class="[item.id == actorModel.id ? 'border-pink-400 border-2':'hover:border-pink-400 hover:border-2']"
                                                            :src="item.thumbnailImagePath" 
                                                            alt="Video avatar"
                                                        >
                                                    </div>
                                                </div>
                                            </div>
                                            <div class="mt-3 flex justify-between">
                                                <div class="">
                                                    <label for="actor-language" class="text-sm sr-only">Select language</label>
                                                    <select v-model="model.language" id="actor-language" class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:max-w-xs sm:text-sm sm:leading-6">
                                                        <option v-for="item in languages" :key="item.id" :value="item.code">
                                                            {{ item.name }}
                                                        </option>
                                                    </select>
                                                </div>
                                                <div class="text-center" v-if="actorModel.id">
                                                    <h6 style="font-size: 0.7rem;">Name: {{ actorModel.name }}</h6>
                                                    <h6 style="font-size: 0.7rem;">Gender: {{ actorModel.gender }}</h6>
                                                    <h6 style="font-size: 0.7rem;">Age: {{ actorModel.age }}</h6>
                                                    <h6 style="font-size: 0.7rem;">Ethnicity: {{ actorModel.ethnicity }}</h6>
                                                    <!-- <button @click="toogleActorPreview"
                                                        type="button"
                                                        class="group 
                                                        py-2 px-6 border border-transparent
                                                        text-sm font-medium text-white
                                                        bg-gray-600 hover:bg-gray-700
                                                        focus:outline-none mt-3 rounded-md"
                                                    >
                                                        Preview 
                                                    </button> -->
                                                </div>
                                                <div>
                                                    <button @click="generateVideo"
                                                        type="button"
                                                        class="group flex justify-center
                                                        py-2 px-4 border border-transparent
                                                        text-sm font-medium text-white
                                                        bg-black 
                                                        focus:outline-none rounded-md"
                                                        :disabled="model.videoLoader == 1"
                                                    >
                                                        Generate
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="mt-3">
                                            <div class="text-center mt-8" v-if="model.videoLoader == 1 || model.videoLoader == 3">
                                                <Spinner fill="black" v-if="model.videoLoader == 1"/>
                                                <p class="mt-3">{{ model.videoLoaderMessage }}</p>
                                            </div>
                                            <div v-if="model.videoLoader == 2">
                                                <div v-if="model.savevideoChecker == 2">
                                                    <iframe :src="model.videoUrl" frameborder="0" width="100%" height="300" class="previewAiVideo"></iframe>
                                                    <!-- <video controls width="100%" height="300px">
                                                        <source src="https://aicoursecentric.com/course_videos/5206e1d915994e779dd044bed1657d33.webm" type="video/mp4">
                                                    </video> -->
                                                </div>
                                                <div class="mt-3 text-center">
                                                    <Spinner fill="black" v-if="model.savevideoChecker == 1"/>
                                                    <p class="mt-3">{{ model.videoLoaderMessage }}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div v-else-if="model.contentLoader == 3">
                                    <p class="text-center mt-28">
                                        <font-awesome-icon icon="fa-solid fa-circle-exclamation" class="mr-1 text-red-400"/>
                                        Post could not be generated, please try again.
                                    </p>
                                </div>
                            </div>
                        </DialogPanel>
                    </TransitionChild>
                </div>
            </div>
        </Dialog>
    </TransitionRoot>
</template>

<script setup>
import { onMounted, ref, reactive, watch, computed, getCurrentInstance } from 'vue'
import { Dialog, DialogPanel, DialogTitle, TransitionChild, TransitionRoot } from '@headlessui/vue'
import { useAiStore } from '../../../stores/aiStore'
import Spinner from '../../Spinner.vue'
import notify from '../../../includes/notify'
import helper from '../../../includes/helper'

const props = defineProps({
    show: Boolean,
})

const emit = defineEmits(['updateShow','updatePresenterVideo'])

const open = ref(props.show)
const internalInstance = getCurrentInstance();

const aiStore = useAiStore()
const actors = computed(() => aiStore.getAiActors)
const languages = computed(() => aiStore.getAiLanguages)
const videoScript = computed(() => aiStore.getAiVideoScript)

let aiVideoCheckerInterval;
let model = reactive({
    topic: videoScript.value.data?.topic,
    language: 'en-US',
    scriptContent: videoScript.value.data?.content,
    pageNumber: 1,
    pageSize: 10,
    contentLoader: Object.keys(videoScript.value.data).length ? 2 : 0,
    actorLoader: 0,
    videoLoader: 0,
    videoLoaderMessage: 'Generating video...',
    videoId: null,
    videoUrl: '',
    savevideoChecker: 0,
    showActorPreview: false
})
let actorModel = ref({
    id: null,
    name: '',
    gender: '',
    age: null,
    ethnicity: '',
    previewVideoPath: null
})

watch(() => props.show, (newVal, oldVal) => {
    if(newVal) {
        open.value = newVal
    }
})

watch(open, (newVal, oldVal) => {
    if(!newVal) {
        emit('updateShow')
    }
})

watch(videoScript, (newVal,oldVal) => {
    model.topic = newVal.data?.topic
    model.scriptContent = newVal.data?.content
    model.contentLoader = Object.keys(newVal.data).length ? 2 : 0
},{deep: true})

function generateVideoScript(){
    internalInstance.appContext.config.globalProperties.$Progress.start();
    model.contentLoader = 1
    aiStore.generateAiScript(model, (status, data) => {
        if(status == 'success'){
            internalInstance.appContext.config.globalProperties.$Progress.finish();
            if(data.content && data.words > 0){
                model.contentLoader = 2
                model.scriptContent = data.content
            }else{
                model.contentLoader = 3
            }
        }else{
            internalInstance.appContext.config.globalProperties.$Progress.fail();
            model.contentLoader = 3
        }
    })
}

function getAiActors(){
    internalInstance.appContext.config.globalProperties.$Progress.start();
    model.actorLoader = 1
    aiStore.fetchAiActors({
        pageNumber: model.pageNumber,
        pageSize: model.pageSize
    },(status, data) => {
        if(status == 'success'){
            internalInstance.appContext.config.globalProperties.$Progress.finish();
            if(data.items.length){
                model.actorLoader = 2
            }else{
                model.actorLoader = 3
            }
        }else{
            internalInstance.appContext.config.globalProperties.$Progress.fail();
            model.actorLoader = 3
        }
    })
}

function paginateActor(pageNumber){
    model.pageNumber = pageNumber
    getAiActors()
}

function selectActor(actor){
    actorModel.value = actor
}

function toogleActorPreview(){
    model.showActorPreview = !model.showActorPreview
}

function generateVideo(){
    model.videoLoader = 1
    model.videoLoaderMessage = 'Generating video...'
    aiStore.generateAiVideo({
        actorId: actorModel.value.id,
        language: model.language,
        script: model.scriptContent
    }, (status, data) => {
        if(status == 'success'){
            model.videoLoaderMessage = data.message
            model.videoId = data.data.id
            aiVideoCheckerInterval = setInterval(() => {
                checkAiVideoStatus()
            }, 120000);
        }else{
            model.videoLoader = 3
            model.videoLoaderMessage = notify.getErrorMessage(data)
        }
    })
}

function checkAiVideoStatus(){
    aiStore.checkAiVideoStatus(model.videoId, (status, res) => {
        if(status == 'success'){
            model.videoLoaderMessage = res.message

            if(res.videoStatus == 'rendering'){
                
            }else if(res.videoStatus == 'Failure' || res.videoStatus == 'Cancelled'){
                model.videoLoader = 3
            }else if(res.videoStatus == 'completed'){
                // model.videoUrl = res.videoUrl
                model.videoLoader = 2
                clearInterval(aiVideoCheckerInterval)

                model.savevideoChecker = 1
                aiVideoCheckerInterval = setInterval(() => {
                    checkVideoSaveStatus()
                }, 120000);
            }
        }else{
            model.videoLoader = 3
            model.videoLoaderMessage = notify.getErrorMessage(res)
            clearInterval(aiVideoCheckerInterval)
        }
    })
}

function checkVideoSaveStatus(){
    model.savevideoChecker = 1
    aiStore.checkVideoSaveStatus(model.videoId, (status, res) => {
        if(status == 'success'){
            if(res.videoStatus == 'completed'){
                model.savevideoChecker = 2
                model.videoLoaderMessage = 'Video saved.'
                model.videoUrl = `${helper.cdnUrl}/${res.videoUrl}`

                emit('updatePresenterVideo', {
                    file: res.videoUrl,
                    cdnUrl: helper.cdnUrl
                })
                clearInterval(aiVideoCheckerInterval)
            }
        }else{
            model.savevideoChecker = 3
            model.videoLoaderMessage = notify.getErrorMessage(res)
            clearInterval(aiVideoCheckerInterval)
        }
    })
}

onMounted(() => {
    aiStore.fetchAiVideoLanguages(() => {})
    aiStore.fetchLastVideoScript(() => {})
})
</script>

<style>

</style>