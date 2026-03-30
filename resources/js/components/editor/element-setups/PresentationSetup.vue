<template>
    <EditorElementSettingLayout>
        <div class="flex justify-between mt-2 px-4">
            <h3 class="text-gray-700 text-md font-semibold">Presenter</h3>
            <TopButtonAction @dispatch-action="topButtonActionReceiver"/>
        </div>
        <div class="mt-4 p-3 text-center bg-gray-400 text-white text-sm">
            <p>Use below tools to cutomize presenter</p>
        </div>
        <div class="px-4 h-[85%] overflow-y-auto editor-sidebar">
            <div class="block mt-3 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <AIGeneratorField @updatePresenterVideo="useAsset"/>
            </div>
            <!-- Record from cam -->
            <div class="block mt-3 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <RecordCam @updatePresenterVideo="useAsset"/>
            </div>
            <div class="block mt-3 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <AssetModal source="video" @useAsset="useAsset"/>
            </div>
            <div class="block mt-3 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <VideoPexelsField />
            </div>
            <div class="block mt-3 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <ExternalMediaUrlField v-model="model.mediaUrl" />
            </div>
            <div class="block mt-3 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <OnclickElementField :data="model" label="When Video Ends" @updateOnclick="updateOnclick" />
            </div>
            <div class="block mt-3 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <ToggleField label="Video fitting" :status="true" @update-field="toggleEmitReciever" />
            </div>
            <div class="block mt-3 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <ToggleField label="Mute" :status="false" @update-field="toggleEmitReciever" />
            </div>
            <div class="block mt-3 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <ToggleField label="Loop" :status="true" @update-field="toggleEmitReciever" />
            </div>
            <div class="block mt-3 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <ToggleField label="Autoplay" :status="true" @update-field="toggleEmitReciever" />
            </div>
            <div class="block mt-3 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <ToggleField label="Show controls" :status="false" @update-field="toggleEmitReciever" />
            </div>
            <div class="block mt-3 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <AnimationField v-model="model.animation" />
            </div>
        </div>
    </EditorElementSettingLayout>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import EditorElementSettingLayout from "../../layouts/EditorElementSettingLayout.vue";
import TopButtonAction from './TopButtonAction.vue';
import RecordCam from '../fields/RecordCam.vue';
import AssetModal from '../../my-assets/AssetModal.vue';
import AnimationField from '../fields/AnimationField.vue';
import VideoPexelsField from '../fields/VideoPexelsField.vue';
import ExternalMediaUrlField from '../fields/ExternalMediaUrlField.vue';
import OnclickElementField from '../fields/OnclickElementField.vue';
import ToggleField from '../fields/ToggleField.vue';
import AIGeneratorField from '../fields/AIGeneratorField.vue';
import debounce from 'lodash.debounce';

const props = defineProps({
    blockType: String,
})
const emit = defineEmits([
    'dispatchChange',
    'elementCustomizer',
    'engageDataVisibility',
    'usePexelsAsset',
    'videoFitting'
])

let model = ref({
    action: '',
    blockType: '',
    mediaUrl: '',
    onClick: '',
    onClickLink: '',
    flow: '',
    borderStyle: 'none',
    colorFilter: 'none',
    objectFitting: 'contain',
    dropShadow: false,
    dropShadowColor: '',
    roundedCorner: 0,
    rotation: 0,
    opacity: 1,
    width: 150,
    height: 150,
    animation: '',
})

watch(() => model.value.mediaUrl, (newVal, oldVal) => {
    updateVideoSrcElement(newVal)
})

watch(() => model.value.animation, (newVal, oldVal) => {
    elementCustomizer({item: newVal, type: 'javascript', name: 'animation'})
})

const topButtonActionReceiver = data => {
    model.value.action = data.action
    if(data.hasOwnProperty('type'))
    model.value.type = data.type

    emit('dispatchChange', {
        action: data.action,
        type: data?.type
    })
}

const useAsset = data => {
    elementCustomizer({item: `${data.cdnUrl}/${data.file}`, type: 'attribute', name: 'src'})
}

const updateVideoSrcElement = (value) => {
    elementCustomizer({item: value, type: 'attribute', name: 'src'})
}

const updateOnclick = data => {
    if(data.onClick == 'link')
        elementCustomizer({item: data.onClickLink, type: 'javascript', name: 'href'})
    else if(data.onClick == 'sequence')
        elementCustomizer({item: data.flow, type: 'javascript', name: 'sequence'})
}

const toggleEmitReciever = (data) => {
    if(data.data_name == 'Video fitting')
        videoFitting(data.status)
    else if(data.data_name == 'Mute')
        elementCustomizer({item: data.status, type: 'property', name: 'muted'})
    else if(data.data_name == 'Loop')
        elementCustomizer({item: data.status, type: 'property', name: 'loop'})
    else if(data.data_name == 'Autoplay')
        elementCustomizer({item: data.status, type: 'property', name: 'autoplay'})
    else if(data.data_name == 'Show controls')
        elementCustomizer({item: data.status, type: 'property', name: 'controls'})
}

const elementCustomizer = debounce((data) => {
    emit('elementCustomizer', data)
},800)

const videoFitting = debounce((status) => {
    emit('videoFitting', status)
},800)

onMounted(() => {
    model.value.blockType = props.blockType
})
</script>

<style>

</style>