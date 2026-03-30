<template>
    <div class="block p-5 bg-white border border-gray-200 rounded shadow dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
        <h2 class="font-medium">Details</h2>
        <div class="mt-4">
            <TextField label="Custom url tag" v-model="optionsModel.url_tag" placeholder="Your custom url tag" />
            <p class="text-sm italic">
                <a :href="`${helper.siteUrl}/${optionsModel.url_tag}`" target="_blank" rel="noopener noreferrer" class="underline">{{ sitehost }}/{{ optionsModel.url_tag }}</a>
            </p>
        </div>
        <div class="mt-4">
            <TextField label="Name" v-model="optionsModel.name" placeholder="Flow identifier" />
        </div>
        <div class="mt-4">
            <TextField label="Page title" v-model="optionsModel.page_title" placeholder="Sharable page title" />
        </div>
        <div class="mt-4">
            <TextAreaField label="Page description" v-model="optionsModel.page_description" placeholder="Sharable page description" />
        </div>
        <h3 class="font-medium mt-4">Widget</h3>
        <p class="mt-2 text-sm italic">
            Note: This will override previous flow assigned to the selected widget below.
        </p>
        <div class="mt-4">
            <SelectField :options="widgetOptions" v-model="optionsModel.widget_id" />
        </div>
        <h3 class="font-medium mt-4">Visibility</h3>
        <div class="mt-4">
            <ToggleField label="On page load" :status="optionsModel.visibility_onpage_load" @updateField="updateField" />
        </div>
        <div class="mt-4">
            <ToggleField label="On page exit" :status="optionsModel.visibility_onpage_exit" @updateField="updateField" />
        </div>
        <div class="mt-4">
            <ToggleField label="On scroll (30%)" :status="optionsModel.visibility_onscroll_percent" @updateField="updateField" />
        </div>
        <div class="mt-4">
            <ToggleField label="On click" :status="optionsModel.visibility_onclick" @updateField="updateField" />
        </div>
        <p class="mt-2 text-sm italic">
            Use JavaScript id or class selectors only. i.e; #checkoutBtn or .BuyNowBtn
        </p>
        <div class="mt-4">
            <TextField label="" v-model="optionsModel.visibility_onclick_element" placeholder="Element selector" />
        </div>
        <div class="mt-4">
            <button @click="saveChanges" class="flex w-full justify-center rounded-md bg-black px-2.5 py-2 text-sm font-semibold leading-6 text-white shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
                <span>Save changes</span>
                <span class="hidden display-spinner">
                    <Spinner fill="white"/>
                </span>
            </button>
        </div>
    </div>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue';
import TextField from '../fields/TextField.vue';
import TextAreaField from '../fields/TextAreaField.vue';
import SelectField from '../fields/SelectField.vue';
import ToggleField from '../editor/fields/ToggleField.vue';
import Spinner from '../Spinner.vue';
import helper from '../../includes/helper';

const props = defineProps({
    options: Object,
    widgets: Array
})

const emit = defineEmits(['saveChanges'])

const sitehost = window.location.host
const optionsModel = ref(props.options)
const widgetOptions = ref([])

watch(() => props.options, (newVal, oldVal) => {
    optionsModel.value = newVal
},{deep: true})

watch(() => props.widgets, (newVal, oldVal) => {
    setWidgetOptions()
},{deep: true})

const updateField = data => {
    switch (data.data_name) {
        case 'On page load':
            optionsModel.value.visibility_onpage_load = data.status
            break;
    
        case 'On page exit':
            optionsModel.value.visibility_onpage_exit = data.status
            break;

        case 'On scroll (30%)':
            optionsModel.value.visibility_onscroll_percent = data.status
            break;

        case 'On click':
            optionsModel.value.visibility_onclick = data.status
            break;
    }
}

const setWidgetOptions = () => {
    widgetOptions.value = []
    widgetOptions.value.push({
        label: 'Select widget',
        value: null
    })
    if(props.widgets.length){
        for(let item of props.widgets){
            widgetOptions.value.push({
                label: item.name,
                value: item.id
            })
        }
    }
}

const saveChanges = () => {
    emit('saveChanges', optionsModel.value)
}

onMounted(() => {
    setWidgetOptions()
})
</script>

<style>

</style>