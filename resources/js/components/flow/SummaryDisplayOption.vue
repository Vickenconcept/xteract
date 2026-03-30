<template>
    <div class="block p-5 bg-white border border-gray-200 rounded shadow dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
        <h2 class="font-medium">Display Options</h2>
        <div class="mt-4">
            <SelectField :options="displayPositions" v-model="optionsModel.display_position" />
        </div>
        <div class="mt-4">
            <ToggleField label="Show as modal" :status="optionsModel.display_as_modal" @updateField="updateField" />
        </div>
        <div class="mt-4">
            <ToggleField label="Auto expand" :status="optionsModel.display_auto_expand" @updateField="updateField" />
        </div>
        <div class="mt-4">
            <ToggleField label="Allow sharing" :status="optionsModel.display_allow_sharing" @updateField="updateField" />
        </div>
        <div class="mt-4">
            <ToggleField label="Allow fullscreen" :status="optionsModel.display_allow_fullscreen" @updateField="updateField" />
        </div>
        <div class="mt-4">
            <ToggleField label="Allow close" :status="optionsModel.display_allow_close" @updateField="updateField" />
        </div>
        <h3 class="font-medium mt-4">Tracking</h3>
        <div class="mt-4">
            <TextField label="Google analytics" v-model="optionsModel.google_analytics_code" placeholder="Paste code" />
        </div>
        <div class="mt-4">
            <TextField label="Facebook pixels" v-model="optionsModel.facebook_analytics_code" placeholder="Paste code" />
        </div>
        <div class="mt-4">
            <TextField label="Other scripts" v-model="optionsModel.other_script_code" placeholder="Paste code" />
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
import { ref, watch } from 'vue';
import SelectField from '../fields/SelectField.vue';
import ToggleField from '../editor/fields/ToggleField.vue';
import TextField from '../fields/TextField.vue';
import Spinner from '../Spinner.vue';

const props = defineProps({
    options: Object
})

const emit = defineEmits(['saveChanges'])

const displayPositions = [
    {label: 'Select position', value: ''},
    {label: 'Top left', value: 'top_left'},
    {label: 'Top right', value: 'top_right'},
    {label: 'Top center', value: 'top_center'},
    {label: 'Bottom left', value: 'bottom_left'},
    {label: 'Bottom right', value: 'bottom_right'},
    {label: 'Bottom center', value: 'bottom_center'},
    {label: 'Center left', value: 'center_left'},
    {label: 'Center right', value: 'center_right'},
    {label: 'Center center', value: 'center_center'},
    {label: 'Random', value: 'random'},
]

const optionsModel = ref(props.options)

watch(() => props.options, (newVal, oldVal) => {
    optionsModel.value = newVal
},{deep: true})

const updateField = data => {
    switch (data.data_name) {
        case 'Show as modal':
            optionsModel.value.display_as_modal = data.status
            break;
    
        case 'Auto expand':
            optionsModel.value.display_auto_expand = data.status
            break;
        
        case 'Allow sharing':
            optionsModel.value.display_allow_sharing = data.status
            break;

        case 'Allow fullscreen':
            optionsModel.value.display_allow_fullscreen = data.status
            break;

        case 'Allow close':
            optionsModel.value.display_allow_close = data.status
            break;
    }
}

const saveChanges = () => {
    emit('saveChanges', optionsModel.value)
}
</script>

<style>

</style>