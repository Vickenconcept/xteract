<template>
    <EditorElementSettingLayout>
        <div class="flex justify-between mt-2 px-4">
            <h3 class="text-gray-700 text-md font-semibold">Board</h3>
            <div class="flex gap-2">
                <!-- <div>
                    <el-tooltip
                    class="box-item"
                    effect="dark"
                    content="Preview"
                    placement="left">
                        <button type="button" @click="previewPopup" class="flex w-full justify-center rounded-md bg-pink-300 px-2.5 py-2.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-300">
                            <font-awesome-icon icon="fa-solid fa-eye"/>
                        </button>
                    </el-tooltip>
                </div> -->
                <div>
                    <el-tooltip
                    class="box-item"
                    effect="dark"
                    content="Export"
                    placement="left">
                        <button type="button" @click="exportPopup" class="flex gap-2 text-sm w-full justify-center rounded-md bg-black px-2.5 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black">
                            <font-awesome-icon icon="fa-solid fa-save" class="mt-1.5"/> Export
                        </button>
                    </el-tooltip>
                </div>
            </div>
        </div>
        <div class="mt-4 p-3 text-center bg-gray-400 text-white text-sm">
            <p>Use below tools to cutomize board</p>
        </div>
        <div class="px-4 h-[85%] overflow-y-auto editor-sidebar">
            <div class="block mt-4 mb-4 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <label for="flow-name" class="block w-full text-sm font-medium leading-6 text-gray-900">Interface Name</label>
                <input type="text" v-model="model.flowName" class="flow_name_field mt-2 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:text-sm sm:leading-6" placeholder="Flow name">
            </div>
            <div class="block mt-4 mb-4 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <label for="url-tag" class="block w-full text-sm font-medium leading-6 text-gray-900">URL Tag</label>
                <input type="text" v-model="model.urlTag" class="url_tag_field mt-2 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:text-sm sm:leading-6" placeholder="URL tag">
            </div>
            <div class="block mt-4 mb-4 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <BgColorField @updateField="useBgColor" />
            </div>

            <!-- ZOOM CONTROLLER -->
            <div class="field block_edit_menu" board_menu="" style="display: block;">
                <div class="editor_zoom_controller bg-white py-2">
                    <!-- <div @click="set_manual_zoom_level('minus')" class="editor_zoom_buttons editor_zoom_button_minus">
                        <font-awesome-icon icon="fa-solid fa-minus" class="text-gray-500"/>
                    </div> -->
                    <div class=" w-full"> 
                        <select @change="updateZoom" class="border-zoom editor_zoom_buttons editor_zoom_level block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-0 ring-inset ring-gray-300 focus:ring-0 focus:ring-inset focus:ring-pink-300 sm:max-w-xs sm:text-sm sm:leading-6">
                            <option style="display: none;" id="manual_zoom_value" value="100">100%</option>
                            <option value="10">10%</option>
                            <option value="25">25%</option>
                            <option value="50">50%</option>
                            <option value="75">75%</option>
                            <option selected value="100">100%</option>
                            <option value="150">150%</option>
                            <option value="200">200%</option>
                        </select>
                    </div>
                    <!-- <div @click="set_manual_zoom_level('plus')" class="editor_zoom_buttons editor_zoom_button_plus">
                        <font-awesome-icon icon="fa-solid fa-plus" class="text-gray-500"/>
                    </div> -->
                </div>
            </div>
        </div>
        
    </EditorElementSettingLayout>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import EditorElementSettingLayout from "../../layouts/EditorElementSettingLayout.vue";
import BgColorField from '../fields/BgColorField.vue';
import helper from '../../../includes/helper';

const props = defineProps({
    data: Object
})
const emit = defineEmits(['setManualZoomLevel','elementCustomizer','exportFlow'])
const zoom = ref(100)
let randString = helper._randomString(6)

const model = ref({
    flowName: props.data.flow_name,
    urlTag: props.data.url_tag
})

watch(() => props.data, (newVal, oldVal) => {
    model.value.flowName = newVal.flow_name
    model.value.urlTag = newVal.url_tag
}, {deep: true})

watch(zoom, (newVal, oldVal) => {
    emit('elementCustomizer', {
        item: newVal, 
        type: 'javascript', 
        name: 'zoom'
    })
})

const useBgColor = (data) => {
    emit('elementCustomizer', {
        item: data.colorCode, 
        type: 'style', 
        name: data.colorName
    })
}

const updateZoom = () => {
    emit('elementCustomizer', {
        item: document.querySelector('.border-zoom').value, 
        type: 'javascript', 
        name: 'zoom'
    })
}

const preview = () => {

}

const exportPopup = () => {
    emit('exportFlow', model.value)
}

const set_manual_zoom_level = action => {
    emit('setManualZoomLevel', action)
}
</script>

<style>

</style>