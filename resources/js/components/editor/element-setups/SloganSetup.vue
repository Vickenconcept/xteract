<template>
    <EditorElementSettingLayout>
        <div class="flex justify-between mt-2 px-4">
            <h3 class="text-gray-700 text-md font-semibold">Slogan</h3>
            <TopButtonAction @dispatch-action="topButtonActionReceiver"/>
        </div>
        <div class="mt-4 p-3 text-center bg-gray-400 text-white text-sm">
            <p>Use below tools to cutomize slogan</p>
        </div>
        <div class="px-4 h-[85%] overflow-y-auto editor-sidebar">
            <div class="block mt-4 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <TextContentField v-model="model.textContent" />
            </div>
            <div class="block mt-3 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <OnclickElementField :data="model" @updateOnclick="updateOnclick" />
            </div>
            <!-- Solgan field -->
            <!-- <div class="block mt-3 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <SloganShopifyField/>
            </div> -->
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
            <div class="block mb-4 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <BgColorField @updateField="useBgColor" />
            </div>
            <!-- Text color -->
            <div class="block mb-4 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <TextColorField @updateField="useTextColor" />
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
                <LineHeightField v-model="model.lineHeight"/>
            </div>
            <div class="block mb-4 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <LetterSpacingField v-model="model.letterSpacing"/>
            </div>
            <div class="block mb-4 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <TextSizeField v-model="model.textSize" />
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
import TextContentField from '../fields/TextContentField.vue';
import OnclickElementField from '../fields/OnclickElementField.vue';
import TextAlignField from '../fields/TextAlignField.vue';
import TextStyleField from '../fields/TextStyleField.vue';
import FontFamilyField from '../fields/FontFamilyField.vue';
import BgColorField from '../fields/BgColorField.vue';
import TextColorField from '../fields/TextColorField.vue';
import BorderStyleField from '../fields/BorderStyleField.vue';
import BorderColorField from '../fields/BorderColorField.vue';
import ColorFilterField from '../fields/ColorFilterField.vue';
import DropShadowField from '../fields/DropShadowField.vue';
import RoundedCorner from '../fields/RoundedCorner.vue';
import RotationField from '../fields/RotationField.vue';
import LineHeightField from '../fields/LineHeightField.vue';
import LetterSpacingField from '../fields/LetterSpacingField.vue';
import TextSizeField from '../fields/TextSizeField.vue';
import WidthxHeightField from '../fields/WidthxHeightField.vue';
import OuterSpacing from '../fields/OuterSpacing.vue';
import InnerSpacing from '../fields/InnerSpacing.vue';
import AnimationField from '../fields/AnimationField.vue';
import SloganShopifyField from '../fields/SloganShopifyField.vue';
import debounce from 'lodash.debounce';

const props = defineProps({
    blockType: String,
})
const emit = defineEmits(['dispatchChange','elementCustomizer'])

let model = ref({
    action: '',
    blockType: '',
    textContent: '',
    onClick: '',
    onClickLink: '',
    flow: '',
    textStyleType: '',
    textStyle: '',
    fontFamily: '',
    borderStyle: 'none',
    colorFilter: 'none',
    dropShadow: false,
    dropShadowColor: '',
    roundedCorner: 0,
    rotation: 0,
    lineHeight: 30,
    letterSpacing: 0,
    textSize: 20,
    opacity: 1,
    width: 150,
    height: 150,
    animation: '',
})

watch(() => model.value.textContent, (newVal, oldVal) => {
    elementCustomizer({item: newVal, type: 'text', name: null})
})

watch(() => model.value.fontFamily, (newVal, oldVal) => {
    elementCustomizer({item: newVal, type: 'style', name: 'font-family'})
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

watch(() => model.value.lineHeight, (newVal, oldVal) => {
    elementCustomizer({item: `${newVal}px`, type: 'style', name: 'line-height'})
})

watch(() => model.value.letterSpacing, (newVal, oldVal) => {
    elementCustomizer({item: `${newVal}px`, type: 'style', name: 'letter-spacing'})
})

watch(() => model.value.textSize, (newVal, oldVal) => {
    elementCustomizer({item: `${newVal}px`, type: 'style', name: 'font-size'})
})

watch(() => model.value.opacity, (newVal, oldVal) => {
    elementCustomizer({item: newVal, type: 'style', name: 'opacity'})
})

watch(() => model.value.animation, (newVal, oldVal) => {
    elementCustomizer({item: newVal, type: 'javascript', name: 'animation'})
})

const updateOnclick = data => {
    if(data.onClick == 'link')
        elementCustomizer({item: data.onClickLink, type: 'javascript', name: 'href'})
    else if(data.onClick == 'sequence')
        elementCustomizer({item: data.flow, type: 'javascript', name: 'sequence'})
}

const setAlignment = data => {
    elementCustomizer({item: data.align, type: 'style', name: data.align == 'break-spaces' ? 'white-space':'text-align'})
}

const setTextStyle = data => {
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

const useBgColor = (data) => {
    elementCustomizer({item: data.colorCode, type: 'style', name: data.colorName})
}

const useTextColor = (data) => {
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

onMounted(() => {
    model.value.blockType = props.blockType
    document.querySelector('.el-slider__bar').style.backgroundColor = '#ED7FB5'
    document.querySelectorAll('.el-slider__button')[0].style.borderColor = '#ED7FB5'
})
</script>

<style>

</style>