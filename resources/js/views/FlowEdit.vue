<template>
    <div>
        <EditorLayout v-slot="scope">
            <BrickSidebar v-if="scope.activeMenu == 'brick'" @addBrickItem="addItem"/>

            <LayoutSidebar v-else-if="scope.activeMenu == 'layout'" @changeLayout="addItem"/>

            <CardSidebar v-else-if="scope.activeMenu == 'card'" @addCardItem="addItem"/>

            <EngageSidebar v-else-if="scope.activeMenu == 'engage'" @addEngageItem="addItem"/>

            <div class="editor_wrapper_region">
                <div class="editor-bg" id="editor-wrapper-parent" style="margin-left: auto;">
                    <!-- Design space -->
                    <div active_block_type="board" id="outside_editor_target" class="editor_target_element" style="display: none; background-color: var(--table_tr);"></div>

                </div>
            </div>

            <ElementSetting 
            :isActiveElement="isActiveElement" 
            :activeElementData="activeElementData"
            :data="model"
            @dispatchChange="dispatchChangeReciever"
            @renderMovable="renderMovable"
            @exportFlow="exportFlow"/>
            
            <Moveable
            v-if="isActiveElement"
            className="moveable"
            :target="['.active_editor_target_element']"
            :draggable="true"
            :scalable="true"
            :rotatable="true"
            @drag="onDrag"
            @scale="onScale"
            @rotate="onRotate"/>

            <VueSelecto
            v-if="isActiveElement"
            :dragContainer='".editor_target_element_container"'
            :selectableTargets='[".editor_target_element"]'
            :selectByClick="true"
            :selectFromInside="false"
            :continueSelect="false"
            :toggleContinueSelect='"shift"'
            :hitRate="0"
            @select="onSelect"/>
        </EditorLayout>
    </div>
</template>

<script setup>
import { computed, ref, watch, getCurrentInstance, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router'
import { useFlowStore } from '../stores/flowStore';

import { useEditorStore } from '../stores/editorStore';
import { VueSelecto } from "vue3-selecto";
import Moveable from "vue3-moveable";
import EditorLayout from '../components/layouts/EditorLayout.vue';
import BrickSidebar from '../components/editor/BrickSidebar.vue';
import CardSidebar from '../components/editor/CardSidebar.vue';
import EngageSidebar from '../components/editor/EngageSidebar.vue';
import LayoutSidebar from '../components/editor/LayoutSidebar.vue';
import ElementSetting from '../components/editor/ElementSetting.vue';
import '../includes/editor'
// import '../includes/textFit'
import '../../css/editor.css'
import '../../css/animate.css'
import editorFunctool from '../includes/editor-functool';
import editorTemplate from '../includes/editor-template';

const route = useRoute()
const router = useRouter()
const flowStore = useFlowStore()
const flowSummary = computed(() => flowStore.getFlowSummary)
const internalInstance = getCurrentInstance();
const editorStore = useEditorStore()

let editorTargetElementContainer, activeEditorTargetElement;
let isActiveElement = ref(false)
let activeElementData = ref({})
let model = ref({
    url_tag: '',
    flow_name: 'New interface'
})

const itemElements = [
    'text','textual','gesture','image','video','button','shape','emoji','audio','giphy','blob','icon','audio','sticker','illustration','frame','logo','pattern','slogan','people','product','scribble','animoji',
    'shopify','amazon','website','blog','soundcloud','paypal','patreon','youtube','twitter','coffee',
    'feedback','conversation','chat','presenter','question','social','rating','survey','callback','contact_us','inquiry'
]

const addItem = (item) => {
    editorTargetElementContainer = document.querySelector('.editor_target_element_container')

    switch (item.ref) {
        case 'brick':            
            editorTargetElementContainer.insertAdjacentHTML(
                'beforeend', 
                editorTemplate.getBrickElement(item.label)
            )
            break;
        case 'layout':
            let editorBoard = document.querySelector('.editor-board')
            if(item.label == 'portrait'){
                editorBoard.style.height = '620px'
                editorBoard.style.width = '360px'
            }else if(item.label == 'landscape'){
                editorBoard.style.height = '480px'
                editorBoard.style.width = '620px'
            }else if(item.label == 'custom'){
                editorBoard.style.height = `${item.measure.height}px`
                editorBoard.style.width = `${item.measure.width}px`
            }
            break;
        case 'card':
            editorTargetElementContainer.insertAdjacentHTML(
                'beforeend', 
                editorTemplate.getCardElement(item.label)
            )
            break;
        case 'engage':
            if (item.label == 'presenter' && document.getElementById("presenter_video")) {
                statusAlert(
                    "Uh uh! sorry you can't have multiple presenter modules active.",
                    "error"
                );
            }else {
                editorTargetElementContainer.insertAdjacentHTML(
                    'beforeend', 
                    editorTemplate.getEngageElement(item.label)
                )
            }
            break;
    }
}

window.addEventListener("click", function(e) {
    e.stopPropagation();
    // Remove active class from all editor target elements
    removeEditorActiveClass(e.target)

    // Add active class on current element
    // setEditorActiveClass(e.target)
});

window.addEventListener("keyup", (e) => {
    if (e.key === 'Delete') {
        removeElement()
        isActiveElement.value = false;
        activeElementData.value.content = null
        activeElementData.value.blockType = 'board'
    }

    activeEditorTargetElement = document.querySelector('.active_editor_target_element')
    if(activeEditorTargetElement){
        activeElementData.value.content = editorFunctool.getActiveElementData(e)
    }
})

function renderMovable(status){
    isActiveElement.value = status
}

function dispatchChangeReciever(data){
    switch (data.action) {
        case 'delete':
            removeElement()
            break;
        case 'duplicate':
            duplicateElement()
            break;
        case 'backforth':
            bringBackForthElement(data.type)
            break;

        default:
            editorFunctool.setActiveElementData(data)
            break;
    }
}

function removeElement(){
    editorFunctool.removeElement()
    isActiveElement.value = false;
}

function duplicateElement(){
    let newElem = editorFunctool.duplicateElement()
    let editorTargetElementContainer = document.querySelector('.editor_target_element_container')
    let transform = 'translate(20px, -20px)';

    if(newElem.style.transform){
        transform = transform.match(/-?[\d\.]+/g).splice(-2)
        transform = `translate(${Number(transform[0]) + 20}px, ${Number(transform[1]) - 20}px)`
    }
    newElem.style.transform = transform
    editorTargetElementContainer.append(newElem)
}

function bringBackForthElement(type){
    isActiveElement.value = true;
    activeEditorTargetElement = document.querySelector('.active_editor_target_element')

    if(activeEditorTargetElement){
        let zIndex = Number(activeEditorTargetElement.style.zIndex);
        if(type == 'forward'){
            activeEditorTargetElement.style.zIndex = ++zIndex
        }else{
            activeEditorTargetElement.style.zIndex = --zIndex
        }
    }
}

function removeEditorActiveClass(elem){
    activeEditorTargetElement = document.querySelectorAll('.active_editor_target_element')
    // if(activeEditorTargetElement && elem.classList.contains('active_editor_target_element')){
    //     isActiveElement.value = false;
    //     for(let elem of activeEditorTargetElement){
    //         elem.classList.remove("active_editor_target_element"); 
    //     }
    // }
    if(elem.classList.contains('editor_target_element')){
        isActiveElement.value = false;
        for(let elem of activeEditorTargetElement){
            elem.classList.remove("active_editor_target_element"); 
        }

        // Add active class on current element
        setTimeout(() => setEditorActiveClass(elem), 100)
    }
    if(elem.getAttribute('active_block_type') == 'board'){
        isActiveElement.value = false;
        activeElementData.value.content = null
        activeElementData.value.blockType = 'board'
    }
}

function setEditorActiveClass(elem){
    if(itemElements.includes(elem.getAttribute("active_block_type"))){
        elem.classList.add("active_editor_target_element")
        isActiveElement.value = true
        // editorFunctool.changeAnchorsColor()
        
        // Set active element data
        activeElementData.value.content = editorFunctool.getActiveElementData(elem)
        activeElementData.value.blockType = elem.getAttribute("active_block_type")
    }
}

const onSelect = (e) => {
    e.added.forEach(el => {
        el.classList.add("selected");
    });
    e.removed.forEach(el => {
        el.classList.remove("selected");
    });
}

const fetchFlow = () => {
    internalInstance.appContext.config.globalProperties.$Progress.start()
    flowStore.showFlow(route.params.id, res => {
        if(res.status == 'success'){
            internalInstance.appContext.config.globalProperties.$Progress.finish()
            
            model.value.url_tag = res.data.data.url_tag
            model.value.flow_name = res.data.data.name
            editorTargetElementContainer = document.querySelector('#editor-wrapper-parent')
            editorTargetElementContainer.insertAdjacentHTML(
                'beforeend', 
                res.data.data.flow_elements
            )
        }else {
            internalInstance.appContext.config.globalProperties.$Progress.fail()
        }
    })
}

const exportFlow = data => {
    flowStore.updateFlow({
        id: route.params.id,
        name: data.flowName,
        url_tag: model.value.url_tag,
        flow_elements: document.querySelector('#exportable_region').outerHTML,
        page_title: flowSummary.value.page_title,
        published: flowSummary.value.published,
        page_description: flowSummary.value.page_description,
        page_content: flowSummary.value.page_content,
        widget_id: flowSummary.value.widget_id,
        visibility_onpage_load: flowSummary.value.visibility_onpage_load,
        visibility_onpage_exit: flowSummary.value.visibility_onpage_exit,
        visibility_onscroll_percent: flowSummary.value.visibility_onscroll_percent,
        visibility_onclick: flowSummary.value.visibility_onclick,
        display_position: flowSummary.value.display_position,
        display_as_modal: flowSummary.value.display_as_modal,
        display_auto_expand: flowSummary.value.display_auto_expand,
        display_allow_sharing: flowSummary.value.display_allow_sharing,
        display_allow_fullscreen: flowSummary.value.display_allow_fullscreen,
        display_allow_close: flowSummary.value.display_allow_close,
        google_analytics_code: flowSummary.value.google_analytics_code,
        facebook_analytics_code: flowSummary.value.facebook_analytics_code,
        other_script_code: flowSummary.value.other_script_code
    }, res => {
        if(res.status == 'success'){
            router.push({name: 'Dashboard'})
        }
    })
}

const onDrag = ({ transform }) => {
    document.querySelector('.active_editor_target_element').style.transform = transform;
}

const onScale = ({ drag }) => {
    document.querySelector('.active_editor_target_element').style.transform = drag.transform;
}

const onRotate = ({ drag }) => {
    document.querySelector('.active_editor_target_element').style.transform = drag.transform;
}

onMounted(() => {
    activeElementData.value.blockType = 'board'
    fetchFlow()
})
</script>

<style>
    .editor-sidebar::-webkit-scrollbar {
        width: 8px;               
    }
    .editor-sidebar::-webkit-scrollbar-track {
        background: #FFFFFF;        /* color of the tracking area */
    }
    .editor-sidebar::-webkit-scrollbar-thumb {
        background-color: #5850EC;    /* color of the scroll thumb */
        border-radius: 20px;       /* roundness of the scroll thumb */
        border: 3px solid #FFFFFF;  /* creates padding around scroll thumb */
    }
</style>