<template>
    <EditorElementSettingLayout>
        <div class="flex justify-between mt-2 px-4">
            <h3 class="text-gray-700 text-md font-semibold">Shopify</h3>
            <TopButtonAction @dispatch-action="topButtonActionReceiver"/>
        </div>
        <div class="mt-4 p-3 text-center bg-gray-400 text-white text-sm">
            <p>Use below tools to cutomize shopify</p>
        </div>
        <div class="px-4 h-[85%] overflow-y-auto editor-sidebar">
            <div class="block mt-3 mb-2 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <RenderCardUrlField use-source="shopify"/>
            </div>
            <div class="block mt-3 mb-2 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <OnclickElementField :data="model" @updateOnclick="updateOnclick"/>
            </div>
            <div class="block mb-2 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <BgColorField @updateField="useColor" />
            </div>
            <div class="block mb-2 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <TextColorField @updateField="useColor" />
            </div>
            <div class="block mb-2 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <BorderStyleField v-model="model.borderStyle"/>
            </div>
            <!-- Border color -->
            <div v-if="model.borderStyle != 'none'" class="block mb-4 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <BorderColorField @updateField="useColor" />
            </div>
            <div>
                <DropShadowField :dropShadow="model.dropShadow" :dropShadowColor="model.dropShadowColor" @updateField="updateDropShadow"/>
            </div>
            <div class="block mb-2 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <RoundedCorner v-model="model.roundedCorner"/>
            </div>
            <div class="block mb-2 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <RotationField v-model="model.rotation"/>
            </div>
            <div class="block mb-2 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <label for="opacity" class="block w-full text-sm font-medium leading-6 text-gray-900">Opacity</label>
                <div class="px-3">
                    <el-slider v-model="model.opacity" :step="0.1" :min="0.0" :max="1" />
                </div>
            </div>
            <!-- product photo url, product name, product price, product label -->
            <div class="block mb-2 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <UrlField label="Product Photo" v-model="model.productPhotoUrl"/>
            </div>
            <div class="block mb-2 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <TextField label="Product Name" v-model="model.productName"/>
            </div>
            <div class="block mb-2 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <NumberField label="Product Price" v-model="model.productPrice" />
            </div>
            <div class="block mb-2 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <TextField label="Product Label" v-model="model.productLabel"/>
            </div>

            <div class="block mb-2 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <AnimationField v-model="model.animation"/>
            </div>
        </div>
    </EditorElementSettingLayout>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import EditorElementSettingLayout from "../../layouts/EditorElementSettingLayout.vue";
import TopButtonAction from './TopButtonAction.vue';
import OnclickElementField from '../fields/OnclickElementField.vue';
import RenderCardUrlField from '../fields/RenderCardUrlField.vue';
import BgColorField from '../fields/BgColorField.vue';
import TextColorField from '../fields/TextColorField.vue';
import BorderStyleField from '../fields/BorderStyleField.vue';
import BorderColorField from '../fields/BorderColorField.vue';
import DropShadowField from '../fields/DropShadowField.vue';
import RoundedCorner from '../fields/RoundedCorner.vue';
import RotationField from '../fields/RotationField.vue';
import AnimationField from '../fields/AnimationField.vue';
import TextField from '../fields/TextField.vue'
import NumberField from '../fields/NumberField.vue'
import UrlField from '../fields/UrlField.vue'
import debounce from 'lodash.debounce';

const props = defineProps({
    blockType: String,
})

const emit = defineEmits([
    'dispatchChange',
    'elementCustomizer',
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
    productPhotoUrl: '',
    productName: '',
    productPrice: 0,
    productLabel: '25% Off',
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

watch(() => model.value.animation, (newVal, oldVal) => {
    elementCustomizer({item: newVal, type: 'javascript', name: 'animation'})
})

watch(() => model.value.productPhotoUrl, (newVal, oldVal) => {
    elementCustomizer({item: newVal, type: 'card-shopify', name: 'product_photo'})
})

watch(() => model.value.productName, (newVal, oldVal) => {
    elementCustomizer({item: newVal, type: 'card-shopify', name: 'product_name'})
})

watch(() => model.value.productPrice, (newVal, oldVal) => {
    elementCustomizer({item: newVal, type: 'card-shopify', name: 'product_price'})
})

watch(() => model.value.productLabel, (newVal, oldVal) => {
    elementCustomizer({item: newVal, type: 'card-shopify', name: 'product_label'})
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

const updateOnclick = data => {
    if(data.onClick == 'link')
        elementCustomizer({item: data.onClickLink, type: 'javascript', name: 'href'})
    else if(data.onClick == 'sequence')
        elementCustomizer({item: data.flow, type: 'javascript', name: 'sequence'})
}

const useColor = (data) => {
    elementCustomizer({item: data.colorCode, type: 'style', name: data.colorName})
}

const updateDropShadow = (data) => {
    model.value.dropShadow = data.dropShadow
    model.value.dropShadowColor = data.dropShadowColor
    elementCustomizer({item: data.dropShadowColor, type: 'style', name: 'filter', dropShadow: data.dropShadow})
}


const elementCustomizer = debounce((data) => {
    emit('elementCustomizer', data)
},800)

onMounted(() => {
    model.value.blockType = props.blockType
    document.querySelector('.el-slider__bar').style.backgroundColor = '#ED7FB5'
    document.querySelectorAll('.el-slider__button')[0].style.borderColor = '#ED7FB5'
})
</script>

<style>

</style>