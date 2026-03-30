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
                    
                    <div id="exportable_region" class="flex justify-center editor-external-wrapper" >
                        <!-- Editor board -->
                        <div active_block_type="board" class="editor-board editor shadow-lg" id="editor-wrapper" style="background-color: rgb(255, 255, 255)" data-custom-width="360" data-custom-height="620"></div>
                        
                        <!-- Elements holder -->
                        <div class="editor_target_element_container"></div>
                    </div>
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
import { onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useEditorStore } from '../stores/editorStore';
import { useFlowStore } from '../stores/flowStore';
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
import helper from '../includes/helper';

const route = useRoute()
const router = useRouter()
const editorStore = useEditorStore()
const flowStore = useFlowStore()

let randString = helper._randomString(6)
let editorTargetElementContainer, activeEditorTargetElement;
let isActiveElement = ref(false)
let activeElementData = ref({})
let model = ref({
    url_tag: randString,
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

const getTemplate = () => {
    editorStore.fetchTemplate(route.params.id, res => {
        editorTargetElementContainer = document.querySelector('.editor_target_element_container')
        editorTargetElementContainer.insertAdjacentHTML(
            'beforeend', 
            res.data.template.container_element
        )
        if(res.data.template.board_bg_color){
            document.querySelector('#editor-wrapper').style.backgroundColor = res.data.template.board_bg_color
        }
    })
}

const exportFlow = data => {
    // console.log(document.querySelector('#exportable_region').outerHTML)
    flowStore.storeFlow({
        flowName: data.flowName,
        urlTag: data.urlTag,
        flowElements: document.querySelector('#exportable_region').outerHTML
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
    if(route.params.id != 0){
        getTemplate()
    }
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
    background-color: #000000;    /* color of the scroll thumb */
    border-radius: 20px;       /* roundness of the scroll thumb */
    border: 3px solid #FFFFFF;  /* creates padding around scroll thumb */
}
</style>