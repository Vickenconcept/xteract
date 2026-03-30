<template>
    <div>
        <div class="mb-3">
            <label for="onClick" class="block text-sm font-medium leading-6 text-gray-900">
                {{ label || 'On Click' }}
            </label>
            <div class="mt-2">
                <select v-model="model.onClick" class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:max-w-xs sm:text-sm sm:leading-6">
                    <option selected disabled value="">Choose an option</option>
                    <option value="none">No redirects</option>
                    <option value="link">Redirect to a link</option>
                    <option value="sequence">Redirect to an interface</option>
                </select>
            </div>
        </div>
        <div class="mb-3">
            <div class="mt-2" v-if="model.onClick == 'link'">
                <input v-model="model.onClickLink" 
                type="url"
                class="mt-2 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:text-sm sm:leading-6" 
                placeholder="https://custom-link.com"/>
            </div>
            <div class="mt-2" v-if="model.onClick == 'sequence'">
                <select v-model="model.flow" class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:max-w-xs sm:text-sm sm:leading-6">
                    <option selected disabled value="">Choose an interface</option>
                    <option v-for="item in flows.data" :key="item.id" :value="item.flow_hash">{{ item.name }}</option>
                </select>
            </div>
        </div>
    </div>
</template>

<script setup>
import { computed, onMounted, ref, watch } from 'vue';
import { useFlowStore } from '../../../stores/flowStore'

const props = defineProps({
    data: Object,
    label: String
})
const emit = defineEmits(['updateOnclick'])
const flowStore = useFlowStore()
const flows = computed(() => flowStore.getFlows)

let model = ref({
    onClick: props.data?.onClick || '',
    onClickLink: props.data?.onClickLink || '',
    flow: props.data?.flow || ''
})

watch(model, (newVal, oldVal) => {
    emit('updateOnclick', newVal)
},{deep: true})

onMounted(() => {
    flowStore.fetchFlows('select', () => {})
})
</script>

<style>

</style>