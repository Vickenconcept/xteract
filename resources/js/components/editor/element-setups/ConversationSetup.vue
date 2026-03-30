<template>
    <EditorElementSettingLayout>
        <div class="flex justify-between mt-2 px-4">
            <h3 class="text-gray-700 text-md font-semibold">Conversation</h3>
            <TopButtonAction @dispatch-action="topButtonActionReceiver"/>
        </div>
        <div class="mt-4 p-3 text-center bg-gray-400 text-white text-sm">
            <p>Use below tools to cutomize conversation</p>
        </div>
        <div class="px-4 mt-4 h-[85%] overflow-y-auto editor-sidebar">
            <div class="block mb-3 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <HeaderTitleField v-model="model.headerTitle" />
            </div>
            <!-- toggle video, audio, live, phone, sms, redirect flow -->
            <ToggleVideoCallField @updateField="updateFormFieldStatus"/>
            <ToggleAudioCallField @updateField="updateFormFieldStatus"/>
            <ToggleLiveChatField @updateField="updateFormFieldStatus"/>
            <!-- <TogglePhoneCallField @updateField="updateFormFieldStatus"/> -->
            <ToggleInstantSmsField @updateField="updateFormFieldStatus"/>
            <ToggleWhatsappField @updateField="updateFormFieldStatus2"/>
            <ToggleTelegramField @updateField="updateFormFieldStatus2"/>
 
            <div class="block mb-4 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <RedirectFlowField label="Redirect If Unavailable" v-model="model.flow"/>
            </div>
            <div class="block mb-4 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <BgColorField @updateField="useColor" />
            </div>
            <div class="block mb-4 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <ButtonColorField @updateField="useColor" />
            </div>
            <div class="block mb-4 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <TextColorField @updateField="useColor" />
            </div>
            <div class="block mb-4 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <BorderStyleField v-model="model.borderStyle"/>
            </div>
            <!-- Border color -->
            <div v-if="model.borderStyle != 'none'" class="block mb-4 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <BorderColorField @updateField="useBorderColor" />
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
                <AnimationField v-model="model.animation" />
            </div>
        </div>
    </EditorElementSettingLayout>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import EditorElementSettingLayout from "../../layouts/EditorElementSettingLayout.vue";
import TopButtonAction from './TopButtonAction.vue';
import HeaderTitleField from '../fields/HeaderTitleField.vue';
import ToggleVideoCallField from '../fields/ToggleVideoCallField.vue';
import ToggleAudioCallField from '../fields/ToggleAudioCallField.vue';
import ToggleLiveChatField from '../fields/ToggleLiveChatField.vue';
import TogglePhoneCallField from '../fields/TogglePhoneCallField.vue';
import ToggleInstantSmsField from '../fields/ToggleInstantSmsField.vue';
import RedirectFlowField from '../fields/RedirectFlowField.vue';
import BgColorField from '../fields/BgColorField.vue';
import ButtonColorField from '../fields/ButtonColorField.vue';
import TextColorField from '../fields/TextColorField.vue';
import BorderStyleField from '../fields/BorderStyleField.vue';
import BorderColorField from '../fields/BorderColorField.vue';
import DropShadowField from '../fields/DropShadowField.vue';
import RoundedCorner from '../fields/RoundedCorner.vue';
import RotationField from '../fields/RotationField.vue';
import AnimationField from '../fields/AnimationField.vue';
import ToggleWhatsappField from '../fields/ToggleWhatsappField.vue';
import ToggleTelegramField from '../fields/ToggleTelegramField.vue';
import debounce from 'lodash.debounce';

const props = defineProps({
    blockType: String,
})
const emit = defineEmits(['dispatchChange','elementCustomizer','engageDataVisibility'])

let model = ref({
    action: '',
    blockType: '',
    headerTitle: '',

    borderStyle: 'none',
    colorFilter: 'none',
    objectFitting: 'fill',
    dropShadow: false,
    dropShadowColor: '',
    roundedCorner: 0,
    rotation: 0,
    opacity: 1,
    animation: '',
    flow: ''
})

watch(() => model.value.flow, (newVal, oldVal) => {
    elementCustomizer({item: newVal, type: 'javascript', name: 'choose_redirect_flow'})
})

watch(() => model.value.headerTitle, (newVal, oldVal) => {
    elementCustomizer({item: newVal, type: 'header-title', name: null})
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

const topButtonActionReceiver = data => {
    model.value.action = data.action
    if(data.hasOwnProperty('type'))
    model.value.type = data.type

    emit('dispatchChange', {
        action: data.action,
        type: data?.type
    })
}

const useColor = (data) => {
    elementCustomizer({item: data.colorCode, type: 'style', name: data.colorName})
}

const updateDropShadow = (data) => {
    model.value.dropShadow = data.dropShadow
    model.value.dropShadowColor = data.dropShadowColor
    elementCustomizer({item: data.dropShadowColor, type: 'style', name: 'filter', dropShadow: data.dropShadow})
}

const updateFormFieldStatus = data => {
    emit('engageDataVisibility', data)
    elementCustomizer({
        type: 'engage-conversation',
        name: data.data_name,
        item: data.data_name == 'video' ? data.channel : data.phone
    })
}

const updateFormFieldStatus2 = data => {
    emit('engageDataVisibility', data)
    elementCustomizer(data)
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