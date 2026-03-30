<template>
    <EditorElementSettingLayout>
        <div class="flex justify-between mt-2 px-4">
            <h3 class="text-gray-700 text-md font-semibold">Audio</h3>
            <TopButtonAction @dispatch-action="topButtonActionReceiver"/>
        </div>
        <div class="mt-4 p-3 text-center bg-gray-400 text-white text-sm">
            <p>Use below tools to cutomize audio</p>
        </div>
        <div class="px-4 h-[85%] overflow-y-auto editor-sidebar">
            <!-- Upload audio -->
            <div class="block mt-3 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <AssetModal source="image" @useAsset="useAsset"/>
            </div>
            <div class="block mt-3 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <OnclickElementField :data="model" @updateOnclick="updateOnclick" />
            </div>
            <div class="block mt-3 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <ExternalMediaUrlField v-model="model.mediaUrl" />
            </div>
            <!-- freesound input -->
            <div class="block mt-4 mb-4 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <AudioFreesoundField/>
            </div>
            <!-- Foreground color pickers -->
            <div class="block mt-4 mb-4 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <FgColorField @updateField="useFgColor" />
            </div>
            <!-- Background color pickers -->
            <div class="block mt-4 mb-4 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <BgColorField @updateField="useBgColor" />
            </div>
            <div class="block mb-4 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <BorderStyleField v-model="model.borderStyle"/>
            </div>
            <!-- Border color -->
            <div v-if="model.borderStyle != 'none'" class="block mb-4 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <BorderColorField @updateField="useBorderColor" />
            </div>
            <div class="block mb-4 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <ColorFilterField :colorFilter="model.colorFilter" @updateField="updateColorFilter" />
            </div>
            <div class="block mb-4 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <ObjectFittingField v-model="model.objectFitting" />
            </div>
            <div>
                <DropShadowField :dropShadow="model.dropShadow" :dropShadowColor="model.dropShadowColor" @updateField="updateDropShadow"/>
            </div>
            <div class="block mb-4 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <RoundedCorner v-model="model.roundedCorner"/>
            </div>
            <div class="block mb-4 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <RotationField v-model="model.rotation"/>
            </div>
            <div class="block mb-4 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <label for="opacity" class="block w-full text-sm font-medium leading-6 text-gray-900">Opacity</label>
                <div class="px-3">
                    <el-slider v-model="model.opacity" :step="0.1" :min="0.0" :max="1" />
                </div>
            </div>
            <div class="block mb-4 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <WidthxHeightField :blockType="model.blockType" @updateModel="updateWidthxHeight"/>
            </div>

            <!-- Mute, Loop, Autoplay -->
            <div class="flex gap-2 block mb-4 px-2.5 py-4 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <label for="mute" class="block w-full text-sm font-medium leading-6 text-gray-900">Mute</label>
                <label class="inline-flex items-center cursor-pointer">
                    <input type="checkbox" id="mute" value="" class="sr-only peer" @change="toogleMute" :checked="model.mute">
                    <div class="relative w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-indigo-300 dark:peer-focus:ring-indigo-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:w-5 after:h-5 after:transition-all dark:border-gray-600 peer-checked:bg-[#ED7FB5]"></div>
                    <span class="ms-3 text-sm font-medium text-gray-900 dark:text-gray-300"></span>
                </label>
            </div>
            <div class="flex gap-2 block mb-4 px-2.5 py-4 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <label for="loop" class="block w-full text-sm font-medium leading-6 text-gray-900">Loop</label>
                <label class="inline-flex items-center cursor-pointer">
                    <input type="checkbox" id="loop" value="" class="sr-only peer" @change="toogleLoop" :checked="model.loop">
                    <div class="relative w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-indigo-300 dark:peer-focus:ring-indigo-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:w-5 after:h-5 after:transition-all dark:border-gray-600 peer-checked:bg-[#ED7FB5]"></div>
                    <span class="ms-3 text-sm font-medium text-gray-900 dark:text-gray-300"></span>
                </label>
            </div>
            <div class="flex gap-2 block mb-4 px-2.5 py-4 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <label for="autoplay" class="block w-full text-sm font-medium leading-6 text-gray-900">Autoplay</label>
                <label class="inline-flex items-center cursor-pointer">
                    <input type="checkbox" id="autoplay" value="" class="sr-only peer" @change="toogleAutoplay" :checked="model.autoplay">
                    <div class="relative w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-indigo-300 dark:peer-focus:ring-indigo-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:w-5 after:h-5 after:transition-all dark:border-gray-600 peer-checked:bg-[#ED7FB5]"></div>
                    <span class="ms-3 text-sm font-medium text-gray-900 dark:text-gray-300"></span>
                </label>
            </div>
            
            <div class="block mb-4 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <OuterSpacing @updateModel="updateOuterSpacing" />
            </div>
            <div class="block mb-4 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <InnerSpacing @updateModel="updateInnerSpacing"/>
            </div>
            <div class="block mb-4 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <AnimationField v-model="model.animation" />
            </div>
        </div>
    </EditorElementSettingLayout>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import EditorElementSettingLayout from "../../layouts/EditorElementSettingLayout.vue";
import TopButtonAction from './TopButtonAction.vue';
import AssetModal from '../../my-assets/AssetModal.vue';
import OnclickElementField from '../fields/OnclickElementField.vue';
import ExternalMediaUrlField from '../fields/ExternalMediaUrlField.vue';
import AudioFreesoundField from '../fields/AudioFreesoundField.vue';
import BgColorField from '../fields/BgColorField.vue';
import FgColorField from '../fields/FgColorField.vue';
import BorderStyleField from '../fields/BorderStyleField.vue';
import BorderColorField from '../fields/BorderColorField.vue';
import ColorFilterField from '../fields/ColorFilterField.vue';
import ObjectFittingField from '../fields/ObjectFittingField.vue';
import DropShadowField from '../fields/DropShadowField.vue';
import RoundedCorner from '../fields/RoundedCorner.vue';
import RotationField from '../fields/RotationField.vue';
import WidthxHeightField from '../fields/WidthxHeightField.vue';
import InnerSpacing from '../fields/InnerSpacing.vue';
import OuterSpacing from '../fields/OuterSpacing.vue';
import AnimationField from '../fields/AnimationField.vue';
import debounce from 'lodash.debounce';

const props = defineProps({
    blockType: String,
})

const emit = defineEmits(['dispatchChange','elementCustomizer'])

let model = ref({
    action: '',
    blockType: '',
    onClick: '',
    onClickLink: '',
    flow: '',
    mediaUrl: '',
    borderStyle: 'none',
    colorFilter: 'none',
    objectFitting: 'fill',
    dropShadow: false,
    dropShadowColor: '',
    roundedCorner: 0,
    rotation: 0,
    opacity: 1,
    width: 150,
    height: 150,
    animation: '',
    mute: false,
    loop: false,
    autoplay: false
})

watch(() => props.blockType, (newVal, oldVal) => {
    model.value.blockType = newVal
},{deep: true})

watch(() => model.value.mediaUrl, (newVal, oldVal) => {
    updateExternalSrcElement(newVal)
})

watch(() => model.value.borderStyle, (newVal, oldVal) => {
    elementCustomizer({item: newVal, type: 'style', name: 'border-style'})
})

watch(() => model.value.objectFitting, (newVal, oldVal) => {
    elementCustomizer({item: newVal, type: 'style', name: 'object-fit'})
})

watch(() => model.value.roundedCorner, (newVal, oldVal) => {
    elementCustomizer({item: `${newVal}px`, type: 'style', name: 'border-radius'})
})

watch(() => model.value.rotation, (newVal, oldVal) => {
    elementCustomizer({item: `rotate(${newVal}deg)`, type: 'style', name: 'transform'})
})

watch(() => model.value.opacity, (newVal, oldVal) => {
    elementCustomizer({item: newVal, type: 'style', name: 'opacity'})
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

const updateOnclick = data => {
    if(data.onClick == 'link')
        elementCustomizer({item: data.onClickLink, type: 'javascript', name: 'href'})
    else if(data.onClick == 'sequence')
        elementCustomizer({item: data.flow, type: 'javascript', name: 'sequence'})
}

const updateExternalSrcElement = (value) => {
    elementCustomizer({item: value, type: 'attribute', name: 'src'})
}

const useFgColor = (data) => {
    elementCustomizer({item: data.colorCode, type: 'tint', name: data.colorName})
}

const useBgColor = (data) => {
    elementCustomizer({item: data.colorCode, type: 'style', name: data.colorName})
}

const useBorderColor = data => {
    elementCustomizer({item: data.colorCode, type: 'style', name: data.colorName})
}

const updateColorFilter = (data) => {
    model.value.colorFilter = data
    elementCustomizer({item: data, type: 'style', name: 'filter'})
}

const updateDropShadow = (data) => {
    model.value.dropShadow = data.dropShadow
    model.value.dropShadowColor = data.dropShadowColor
    elementCustomizer({item: data.dropShadowColor, type: 'style', name: 'filter', dropShadow: data.dropShadow})
}

const updateWidthxHeight = data => {
    elementCustomizer(data)
}

const updateInnerSpacing = data => {
    elementCustomizer(data)
}

const updateOuterSpacing = data => {
    elementCustomizer(data)
}

const toogleMute = (ev) => {
    model.value.mute = ev.target.checked
    elementCustomizer({item: ev.target.checked, type: 'property', name: 'muted'})
}

const toogleLoop = (ev) => {
    model.value.loop = ev.target.checked
    elementCustomizer({item: ev.target.checked, type: 'property', name: 'loop'})
}

const toogleAutoplay = (ev) => {
    model.value.autoplay = ev.target.checked
    elementCustomizer({item: ev.target.checked, type: 'property', name: 'autoplay'})
}

const elementCustomizer = debounce((data) => {
    emit('elementCustomizer', data)
},700)

onMounted(() => {
    model.value.blockType = props.blockType
    document.querySelector('.el-slider__bar').style.backgroundColor = '#ED7FB5'
    document.querySelectorAll('.el-slider__button')[0].style.borderColor = '#ED7FB5'
})
</script>

<style>

</style>