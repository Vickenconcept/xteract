<template>
    <div>
        <div class="template-header-card rounded-lg p-6">
            <div class="flex gap-40">
                <div class="template-header-title">Explore Exciting Story Design Templates!</div>
                <div class="sticker-1">
                    <div class="sticker-1-img"></div>
                </div>
            </div>
            <div class="flex gap-20">
                <p class="template-header-description mt-3">Discover a variety of customizable templates to bring your stories to life with ease and creativity.</p>
                <span>
                    <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 36 36" fill="none">
                    <path d="M18 0L22.8616 13.1384L36 18L22.8616 22.8616L18 36L13.1384 22.8616L0 18L13.1384 13.1384L18 0Z" fill="white" fill-opacity="0.4"/>
                    </svg>
                </span>
            </div>
        </div>
        <div class="mt-3">
            <nav class="bg-[#F3E1FF] dark:bg-gray-700 rounded-lg">
                <div class="max-w-screen-xl px-4 py-3 mx-auto">
                    <div class="flex items-center">
                        <ul class="flex flex-row font-medium mt-0 space-x-8 rtl:space-x-reverse text-sm">
                            <li v-for="(item, i) in templateFilters" :key="i">
                                <a href="javascript:void(0)" @click="selectCateory(item)"
                                :class="[
                                    $route.query.category == item || (!$route.query.category && item == 'all')
                                    ? 'text-[#ED7FB5]':'text-gray-900',
                                    'dark:text-white hover:underline capitalize'
                                ]"
                                style="font-family: Work Sans;">{{ item }}</a>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
        </div>
        <div class="grid grid-cols-12 gap-2 mx-10 mt-10">
            <div class="col-span-3">
                <div @click="useTemplate0" class="border border-dashed border-2 px-4 py-36 text-center text-gray-500 hover:bg-gray-200 rounded cursor-pointer">
                    <font-awesome-icon icon="fa-solid fa-palette" class="text-7xl"/>
                    <h1 class="mt-4">Create from scratch</h1>
                </div>
            </div>
            <div class="col-span-3 mb-2" v-for="(item, i) in flowTemplates" :key="i">
                <div class="border border-dashed border-2 text-center hover:bg-gray-200 rounded template-container">
                    <img :src="item.image" alt="template-previews">
                    <div class="overlay flex justify-center py-[180px] px-4">
                        <button type="button" @click="useTemplate(item)" class="w-full rounded-md bg-indigo-600 text-white hover:text-white focus:outline-none focus:ring-0 focus:ring-white focus:ring-offset-0 focus:ring-offset-gray-800 px-4 py-2 text-sm theme-btn-bg">
                            <font-awesome-icon icon="fa-solid fa-plus" class="mr-1"/>
                            Use template
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { computed, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useEditorStore } from '../stores/editorStore';

const router = useRouter()
const route = useRoute()
const editorStore = useEditorStore()
const flowTemplates = computed(() => editorStore.getFlowTemplates)
const templateFilters = [
    'all','fashion','beauty','social','advertisement','ecommerce','feedback','lead-funnels'
]

const selectCateory = (category) => {
    router.push({
        name: 'Template',
        query: {category: category}
    })
    getFlowTemplates(category)
}

const useTemplate = (data) => {
    router.push({
        name: 'Editor', 
        params: {id: data.templateId},
        query: {type: 'template'}
    })
}

const useTemplate0 = () => {
    router.push({
        name: 'Editor', 
        params: {id: 0},
    })
}

const getFlowTemplates = category => {
    editorStore.fetchFlowTemplates(category, res => {})
}

onMounted(() => {
    if(route.query.category)
        getFlowTemplates(route.query.category)
    else
        getFlowTemplates('all')
})
</script>

<style >
.template-header-card{
    width: 1050px;
    height: 196.83px;
    /* flex-shrink: 0; */
    /* border-radius: 0px 0px 0px 14.473px; */
    background: url('/components/images/Rectangle 2796.png');
}
.template-header-title{
    width: 405px;
    height: 76.235px;
    flex-shrink: 0;
    color: #FFF;
    font-family: "Work Sans";
    font-size: 32.414px;
    font-style: normal;
    font-weight: 700;
    line-height: 123%; /* 39.869px */
}
.template-header-description{
    width: 481px;
    height: 30px;
    flex-shrink: 0;
    color: #FFF;
    font-family: "Work Sans";
    font-size: 18px;
    font-style: normal;
    font-weight: 400;
    line-height: 123%; /* 22.14px */
}
.sticker-1{
    width: 52.71px;
    height: 52.71px;
    transform: rotate(-16.173deg);
    flex-shrink: 0;
    border-radius: 13.177px;
    background: #ABF94B;
    
}
.sticker-1-img{
    width: 34.234px;
    height: 34.385px;
    transform: rotate(0.03deg);
    flex-shrink: 0;
    background: url('/components/images/Pen tol.png');
    margin: 10px;
}

.template-container{
    position: relative;
    /* width: 50%; */
    /* max-width: 300px; */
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
    /* padding: 20px; */
    text-align: center;
}

.template-container:hover .overlay {
    opacity: 1;
}
</style>