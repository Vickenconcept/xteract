<template>
    <EditorElementSettingLayout>
        <div class="flex justify-between mt-2 px-4">
            <h3 class="text-gray-700 text-md font-semibold">Illustration</h3>
            <TopButtonAction @dispatch-action="topButtonActionReceiver"/>
        </div>
        <div class="mt-4 p-3 text-center bg-gray-400 text-white text-sm">
            <p>Use below tools to cutomize illustration</p>
        </div>
        <div class="px-4 h-[85%] overflow-y-auto editor-sidebar">
            <div class="block mt-3 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <OnclickElementField :data="model" @updateOnclick="updateOnclick" />
            </div>
            <!-- illustrationAssets -->
            <div class="mb-3 mt-3" v-if="illustrationAssets.length">
                <div class="grid grid-cols-3 gap-2">
                    <div v-for="(item, i) in newIllustrationAssets" :key="i" @click="useIllustrationAsset(item)" 
                        style="padding: 5px;" 
                        class="bg-white border border-2 figure_searched_assets figure_searched_assets_2">
                        <img :src="item" alt="asset-preview" style="padding: 5px;">
                    </div>
                </div>
                <button v-if="illustrationAssetButtonShow" type="button" @click="showMore" class="flex w-full justify-center rounded-md bg-black px-2.5 py-2 text-sm font-semibold leading-6 text-white shadow-sm  focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black">
                    Show more
                </button>
                <button v-else type="button" @click="showMore" class="flex w-full justify-center rounded-md bg-black px-2.5 py-2 text-sm font-semibold leading-6 text-white shadow-sm  focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black">
                    Show less
                </button>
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
import OnclickElementField from '../fields/OnclickElementField.vue';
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
import OuterSpacing from '../fields/OuterSpacing.vue';
import InnerSpacing from '../fields/InnerSpacing.vue';
import AnimationField from '../fields/AnimationField.vue';
import debounce from 'lodash.debounce';

const props = defineProps({
    blockType: String,
    illustrationAssets: Array,
})
const emit = defineEmits(['dispatchChange','elementCustomizer','useIllustrationAsset'])

let model = ref({
    action: '',
    blockType: '',
    onClick: '',
    onClickLink: '',
    flow: '',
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
})

let newIllustrationAssets = ref([])
let illustrationAssetShowCount = ref(0)
let illustrationAssetButtonShow = ref(true)

watch(() => props.blockType, (newVal, oldVal) => {
    model.value.blockType = newVal
},{deep: true})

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

const useIllustrationAsset = (assetItem) => {
    emit('useIllustrationAsset', {
        item: assetItem,
        type: 'image'
    })
}

const updateOnclick = data => {
    if(data.onClick == 'link')
        elementCustomizer({item: data.onClickLink, type: 'javascript', name: 'href'})
    else if(data.onClick == 'sequence')
        elementCustomizer({item: data.flow, type: 'javascript', name: 'sequence'})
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

const elementCustomizer = debounce((data) => {
    emit('elementCustomizer', data)
},700)

const showMore = () => {
    if(illustrationAssetShowCount.value < props.illustrationAssets.length || newIllustrationAssets.value.length == 0) {
        illustrationAssetButtonShow.value = true
        illustrationAssetShowCount.value += 10
        newIllustrationAssets.value = []

        for (let i = 0; i < illustrationAssetShowCount.value; i++) {
            if(props.illustrationAssets[i])
                newIllustrationAssets.value.push(props.illustrationAssets[i])
        }
        if(props.illustrationAssets.length == newIllustrationAssets.value.length)
            illustrationAssetButtonShow.value = false
    }else{
        illustrationAssetShowCount.value = 10
        newIllustrationAssets.value = []

        for (let i = 0; i < illustrationAssetShowCount.value; i++) {
            newIllustrationAssets.value.push(props.illustrationAssets[i])
        }
        illustrationAssetButtonShow.value = true
    }
}

onMounted(() => {
    model.value.blockType = props.blockType
    document.querySelector('.el-slider__bar').style.backgroundColor = '#ED7FB5'
    document.querySelectorAll('.el-slider__button')[0].style.borderColor = '#ED7FB5'
    setTimeout(() => showMore(), 1000)
})
</script>

<style>

</style>