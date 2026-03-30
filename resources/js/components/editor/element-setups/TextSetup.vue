<template>
    <EditorElementSettingLayout>
        <div class="flex justify-between mt-2 px-4">
            <h3 class="text-gray-700 text-md font-semibold">Text</h3>
            <TopButtonAction @dispatch-action="topButtonActionReceiver"/>
        </div>
        <div class="mt-4 p-3 text-center bg-gray-400 text-white text-sm">
            <p>Use below tools to customize text</p>
        </div>
        <div class="px-4 h-[85%] overflow-y-auto editor-sidebar">
            <div class="block mt-4 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <TextContentField v-model="model.textContent" />
            </div>
            <div class="block mt-3 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <OnclickElementField :data="model" @updateOnclick="updateOnclick" />
            </div>
            <!-- Textual assets -->
            <div class="mb-3 mt-3" v-if="textualAssets.length">
                <div class="grid grid-cols-2 gap-2">
                    <div v-for="(item, i) in newTextualAssets" :key="i" @click="useTextualAsset(item)" 
                        style="padding: 5px;" 
                        class="bg-indigo-300 figure_searched_assets figure_searched_assets_2">
                        <img :src="item" alt="asset-preview" style="padding: 5px;">
                    </div>
                </div>
                <button v-if="textualAssetButtonShow" type="button" @click="showMore" class="flex w-full justify-center rounded-md bg-black px-2.5 py-2 text-sm font-semibold leading-6 text-white shadow-sm  focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
                    Show more
                </button>
                <button v-else type="button" @click="showMore" class="flex w-full justify-center rounded-md bg-black px-2.5 py-2 text-sm font-semibold leading-6 text-white shadow-sm  focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
                    Show less
                </button>
            </div>
            <div v-if="model.blockType == 'text'">
                <!-- Text Align -->
                <div class="block mt-4 mb-4 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                    <TextAlignField @setAlignment="setAlignment" />
                </div>
                <!-- Text style -->
                <div class="block mt-4 mb-4 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                    <TextStyleField @updateField="setTextStyle" />
                </div>
                <!-- Font family -->
                <div class="block mt-4 mb-4 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                    <FontFamilyField v-model="model.fontFamily" />
                </div>
                <!-- Text color -->
                <div class="block mb-4 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                    <TextColorField @updateField="useTextColor" />
                </div>
            </div>
            <!-- Foreground color pickers -->
            <div v-if="model.blockType == 'textual'" class="block mt-4 mb-4 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <FgColorField @updateField="useFgColor" />
            </div>
            <!-- Background color pickers -->
            <div class="block mb-4 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <BgColorField @updateField="useBgColor" />
            </div>
            <!-- Border style -->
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
            <div>
                <DropShadowField :dropShadow="model.dropShadow" :dropShadowColor="model.dropShadowColor" @updateField="updateDropShadow"/>
            </div>
            <div class="block mb-4 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <RoundedCorner v-model="model.roundedCorner"/>
            </div>
            <div class="block mb-4 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <RotationField v-model="model.rotation"/>
            </div>
            <!-- If model.blockType = text: -->
            <div v-if="model.blockType == 'text'">
                <div class="block mb-4 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                    <LineHeightField v-model="model.lineHeight"/>
                </div>
                <div class="block mb-4 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                    <LetterSpacingField v-model="model.letterSpacing"/>
                </div>
                <div class="block mb-4 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                    <TextSizeField v-model="model.textSize" />
                </div>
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
import FontFamilyField from '../fields/FontFamilyField.vue';
import BorderStyleField from '../fields/BorderStyleField.vue';
import BorderColorField from '../fields/BorderColorField.vue';
import ColorFilterField from '../fields/ColorFilterField.vue';
import TextStyleField from '../fields/TextStyleField.vue';
import TextColorField from '../fields/TextColorField.vue';
import BgColorField from '../fields/BgColorField.vue';
import FgColorField from '../fields/FgColorField.vue';
import AnimationField from '../fields/AnimationField.vue';
import DropShadowField from '../fields/DropShadowField.vue';
import OnclickElementField from '../fields/OnclickElementField.vue';
import TopButtonAction from './TopButtonAction.vue';
import InnerSpacing from '../fields/InnerSpacing.vue';
import OuterSpacing from '../fields/OuterSpacing.vue';
import WidthxHeightField from '../fields/WidthxHeightField.vue';
import RotationField from '../fields/RotationField.vue';
import RoundedCorner from '../fields/RoundedCorner.vue';
import TextContentField from '../fields/TextContentField.vue';
import TextAlignField from '../fields/TextAlignField.vue';
import LineHeightField from '../fields/LineHeightField.vue';
import LetterSpacingField from '../fields/LetterSpacingField.vue';
import TextSizeField from '../fields/TextSizeField.vue';
import debounce from 'lodash.debounce'

const props = defineProps({
    textualAssets: Array,
    activeElementData: Object
})
const emit = defineEmits(['useTextualAsset','elementCustomizer','dispatchChange'])

let model = ref({
    blockType: '',
    textContent: '',
    onClick: '',
    onClickLink: '',
    flow: '',
    textAlign: 'center',
    textStyleType: '',
    textStyle: '',
    fontFamily: '',
    fgColor: '',
    bgColor: '',
    textColor: '',
    borderStyle: 'none',
    borderColor: '',
    colorFilter: 'none',
    dropShadow: false,
    dropShadowColor: '',
    roundedCorner: 0,
    rotation: 0,
    lineHeight: 30,
    letterSpacing: 0,
    textSize: 20,
    opacity: 1,
    width: 200,
    height: 40,
    outerSpacing: {marginTop: 0, marginRight: 0, marginBottom: 0, marginLeft: 0},
    innerSpacing: {marginTop: 0, marginRight: 0, marginBottom: 0, marginLeft: 0},
    animation: '',
    action: ''
})
let newTextualAssets = ref([])
let textualAssetShowCount = ref(0)
let textualAssetButtonShow = ref(true)

const textAligns = [
    {align: 'left', icon: 'fa-align-left', label: 'Algin left'},
    {align: 'center', icon: 'fa-align-center', label: 'Algin center'},
    {align: 'right', icon: 'fa-align-right', label: 'Algin right'},
    {align: 'justify', icon: 'fa-align-justify', label: 'Justify'},
    {align: 'break-spaces', icon: '', label: 'Wrap'},
]

// watch(() => props.activeElementData, (newVal, oldVal) => {
//     model.value.textContent = newVal?.content
//     model.value.blockType = newVal?.blockType
// },{deep: true})

watch(() => model.value.textContent, (newVal, oldVal) => {
    elementCustomizer({item: newVal, type: 'text', name: null})
})

watch(() => model.value.borderStyle, (newVal, oldVal) => {
    elementCustomizer({item: newVal, type: 'style', name: 'border-style'})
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

watch(() => model.value.fontFamily, (newVal, oldVal) => {
    elementCustomizer({item: newVal, type: 'style', name: 'font-family'})
})

watch(() => model.value.lineHeight, (newVal, oldVal) => {
    elementCustomizer({item: `${newVal}px`, type: 'style', name: 'line-height'})
})

watch(() => model.value.letterSpacing, (newVal, oldVal) => {
    elementCustomizer({item: `${newVal}px`, type: 'style', name: 'letter-spacing'})
})

watch(() => model.value.textSize, (newVal, oldVal) => {
    elementCustomizer({item: `${newVal}px`, type: 'style', name: 'font-size'})
})

watch(() => model.value.animation, (newVal, oldVal) => {
    elementCustomizer({item: newVal, type: 'javascript', name: 'animation'})
})

const updateWidthxHeight = data => {
    elementCustomizer(data)
}

const updateInnerSpacing = data => {
    elementCustomizer(data)
}

const updateOuterSpacing = data => {
    elementCustomizer(data)
}

const useTextualAsset = (assetItem) => {
    emit('useTextualAsset', {
        item: assetItem,
        type: 'textual'
    })
}

const useFgColor = (data) => {
    model.value.fgColor = data.colorCode
    elementCustomizer({item: data.colorCode, type: 'tint', name: data.colorName})
}

const useBgColor = (data) => {
    model.value.bgColor = data.colorCode
    elementCustomizer({item: data.colorCode, type: 'style', name: data.colorName})
}

const useBorderColor = data => {
    elementCustomizer({item: data.colorCode, type: 'style', name: data.colorName})
}

const useTextColor = (data) => {
    model.value.textColor = data.colorCode
    elementCustomizer({item: data.colorCode, type: 'style', name: data.colorName})
}

const updateDropShadow = (data) => {
    model.value.dropShadow = data.dropShadow
    model.value.dropShadowColor = data.dropShadowColor
    elementCustomizer({item: data.dropShadowColor, type: 'style', name: 'filter', dropShadow: data.dropShadow})
}

const setAlignment = data => {
    model.value.textAlign = data.align
    elementCustomizer({item: data.align, type: 'style', name: data.align == 'break-spaces' ? 'white-space':'text-align'})
}

const setTextStyle = (data) => {
    model.value.textStyleType = data.type
    if(['underline','line-through'].includes(model.value.textStyle)){
        model.value.textStyle = 'none'
    }else if(model.value.textStyle == 'italic'){
        model.value.textStyle = 'normal'
    }else if(model.value.textStyle == 'bold'){
        model.value.textStyle = 'normal'
    }else if(model.value.textStyle == 'uppercase'){
        model.value.textStyle = 'lowercase'
    }else{
        model.value.textStyle = data.style
    }
    elementCustomizer({item: model.value.textStyle, type: 'style', name: data.type})
}

const updateOnclick = data => {
    model.value.onClick = data.onClick
    model.value.onClickLink = data.onClickLink
    model.value.flow = data.flow

    if(data.onClick == 'link')
        elementCustomizer({item: data.onClickLink, type: 'javascript', name: 'href'})
    else if(data.onClick == 'sequence')
        elementCustomizer({item: data.flow, type: 'javascript', name: 'sequence'})
}

const updateColorFilter = (data) => {
    model.value.colorFilter = data
    elementCustomizer({item: data, type: 'style', name: 'filter'})
}

debounce(function dispatchChange(){
    emit('dispatchChange', model.value)
},500)

function elementCustomizer(data){
    emit('elementCustomizer', data)
}

const topButtonActionReceiver = data => {
    model.value.action = data.action
    if(data.hasOwnProperty('type'))
    model.value.type = data.type

    emit('dispatchChange', {
        action: data.action,
        type: data?.type
    })
}

const showMore = () => {
    if(textualAssetShowCount.value < props.textualAssets.length || newTextualAssets.value.length == 0) {
        textualAssetButtonShow.value = true
        textualAssetShowCount.value += 10
        newTextualAssets.value = []

        for (let i = 0; i < textualAssetShowCount.value; i++) {
            if(props.textualAssets[i])
                newTextualAssets.value.push(props.textualAssets[i])
        }
        if(props.textualAssets.length == newTextualAssets.value.length)
            textualAssetButtonShow.value = false
    }else{
        textualAssetShowCount.value = 10
        newTextualAssets.value = []

        for (let i = 0; i < textualAssetShowCount.value; i++) {
            newTextualAssets.value.push(props.textualAssets[i])
        }
        textualAssetButtonShow.value = true
    }
}


onMounted(() => {
    document.querySelector('.el-slider__bar').style.backgroundColor = '#ED7FB5'
    document.querySelectorAll('.el-slider__button')[0].style.borderColor = '#ED7FB5'
    setTimeout(() => showMore(), 1000)

    // model.value.textContent = props.activeElementData?.content
    model.value.blockType = props.activeElementData?.blockType
})
</script>

<style scoped>

</style>