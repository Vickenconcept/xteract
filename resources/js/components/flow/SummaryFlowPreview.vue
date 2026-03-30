<template>
    <div class="block p-2 bg-white border border-gray-200 rounded shadow dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
        <div class="border flex gap-2 p-2 rounded">
            <div class="pt-1">
                <el-tooltip
                    class="box-item"
                    effect="dark"
                    content="Preview"
                    placement="top"
                >
                <a :href="`/${optionsModel.url_tag}`" target="_blank" class="flex w-full justify-center rounded-md bg-[#F5F5F5] px-2.5 py-2 text-sm font-semibold leading-6 text-[#787878] shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
                    <font-awesome-icon icon="fa-solid fa-display"/>
                </a>
                </el-tooltip>
            </div>
            <div class="pt-1">
                <el-tooltip
                    class="box-item"
                    effect="dark"
                    content="Interactions"
                    placement="top"
                >
                <router-link :to="{name: 'Interaction', params: {flowId: $route.params.flowId}}" class="flex w-full justify-center rounded-md bg-[#F5F5F5] px-2.5 py-2 text-sm font-semibold leading-6 text-[#787878] shadow-sm  focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
                    <font-awesome-icon icon="fa-regular fa-message"/>
                </router-link>
                </el-tooltip>
            </div>
            <div class="pt-1">
                <el-tooltip
                    class="box-item"
                    effect="dark"
                    content="Edit"
                    placement="top"
                >
                <router-link :to="{name: 'FlowEdit', params: {id: $route.params.flowId}}" class="flex w-full justify-center rounded-md bg-[#F5F5F5] px-2.5 py-2 text-sm font-semibold leading-6 text-[#787878] shadow-sm  focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
                    <font-awesome-icon icon="fa-solid fa-pen-to-square"/>
                </router-link>
                </el-tooltip>
            </div>
            <div class="pt-1">
                <el-tooltip
                    class="box-item"
                    effect="dark"
                    content="Delete"
                    placement="top"
                >
                <button type="button" @click="setDelete" class="flex w-full justify-center rounded-md bg-[#F5F5F5] px-2.5 py-2 text-sm font-semibold leading-6 text-[#787878] shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
                    <font-awesome-icon icon="fa-solid fa-trash-can"/>
                </button>
                </el-tooltip>
            </div>
            <div>
                <ToggleField label="" :status="optionsModel.published" @updateField="updateField" />
            </div>
        </div>
        <div class="mt-3" style="border-radius: 5px; background: var(--body_color); width: 100%; max-height: 620px; height: 620px;">
            <iframe title="Flow preview" :src="`/render/${optionsModel.flow_hash}`" scrolling="no" frameborder="0" style="
                background: var(--body_color);
                width: 100%;
                height: 100%;
                border-radius: inherit;
            "></iframe>
        </div>

        <DeleteComfirm
        referer="flow"
        :show="showDelete"
        @updateShow="showDelete = false"
        @confirm="deleteFlow"/>
    </div>
</template>

<script setup>
import { ref, watch } from 'vue';
import ToggleField from '../editor/fields/ToggleField.vue';
import DeleteComfirm from '../DeleteComfirm.vue';

const props = defineProps({
    options: Object
})

const emit = defineEmits(['saveChanges','delete'])

const optionsModel = ref(props.options)
let showDelete = ref(false)

watch(() => props.options, (newVal, oldVal) => {
    optionsModel.value = newVal
},{deep: true})

const setDelete = () => showDelete.value = true

const updateField = data => {
    optionsModel.value.published = data.status
    saveChanges()
}

const saveChanges = () => {
    emit('saveChanges', optionsModel.value)
}

const deleteFlow = () => {
    emit('delete')
}

</script>

<style>

</style>