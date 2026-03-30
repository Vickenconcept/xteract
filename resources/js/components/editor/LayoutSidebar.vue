<template>
    <div>
        <aside id="layout-sidebar" class="fixed top-0 left-[5.5rem] z-40 w-64 h-screen transition-transform -translate-x-full sm:translate-x-0" aria-label="Sidebar">
            <div class="h-full px-4 py-4 overflow-y-auto bg-gray-50 dark:bg-gray-800 editor-sidebar">
                <h3 class="text-gray-700 text-sm mt-2 mb-4 font-semibold">Layout</h3>
                <div class="mb-2">
                    <button type="button" @click="changeLayout('portrait')" class="border rounded bg-white w-full py-2 px-3 flex gap-3 text-sm text-start hover:bg-[#F3E1FF] hover:text-black">
                        <span>
                            <svg style="margin-top: -3px; width: 23px; height: 23px;" xmlns="http://www.w3.org/2000/svg" class="module-item-icon" width="44" height="44" viewBox="0 0 24 24" stroke-width="2" stroke="#3CA7FF" fill="none" stroke-linecap="round" stroke-linejoin="round">
                                <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                                <rect x="4" y="8" width="12" height="16" rx="2"></rect>
                            </svg>
                        </span>
                        Portrait
                    </button>
                </div>
                <div class="mb-2">
                    <button type="button" @click="changeLayout('landscape')" class="border rounded bg-white w-full py-2 px-3 flex gap-3 text-sm text-start hover:bg-[#F3E1FF] hover:text-black">
                        <span>
                            <svg style="margin-top: -3px; width: 23px; height: 23px;" xmlns="http://www.w3.org/2000/svg" class="module-item-icon" width="44" height="44" viewBox="0 0 24 24" stroke-width="2" stroke="#3CA7FF" fill="none" stroke-linecap="round" stroke-linejoin="round">
                                <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                                <rect x="4" y="8" width="16" height="12" rx="2"></rect>
                            </svg>
                        </span>
                        Landscape
                    </button>
                </div>
                <div class="mb-2">
                    <button type="button" @click="changeLayout('custom')" class="border rounded bg-white w-full py-2 px-3 flex gap-3 text-sm text-start hover:bg-[#F3E1FF] hover:text-black">
                        <span>
                            <svg style="margin-top: -3px; width: 23px; height: 23px;" xmlns="http://www.w3.org/2000/svg" class="module-item-icon" width="44" height="44" viewBox="0 0 24 24" stroke-width="2" stroke="#3CA7FF" fill="none" stroke-linecap="round" stroke-linejoin="round">
                                <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                                <rect x="4" y="8" width="16" height="16" rx="2"></rect>
                            </svg>
                        </span>
                        Custom
                    </button>
                    <div class="mt-4" v-if="layout === 'custom'">
                        <div class="mb-3">
                            <label for="width" class="block text-sm font-medium leading-6 text-gray-900">Width</label>
                            <input v-model="customModel.width" type="number" class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6" />
                        </div>
                        <div class="mb-3">
                            <label for="height" class="block text-sm font-medium leading-6 text-gray-900">Height</label>
                            <input v-model="customModel.height" type="number" class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6" />
                        </div>
                    </div>
                </div>
            </div>
        </aside>
    </div>
</template>

<script setup>
import { ref, watch } from 'vue'

const emit = defineEmits(['changeLayout'])
const customModel = ref({
    height: 480,
    width: 480
})
let layout = ref('portrait')

watch(customModel, (newVal, oldVal) => {
    changeLayout('custom')
},{deep: true})

const changeLayout = (label) => {
    layout.value = label
    emit('changeLayout', {
        ref: 'layout',
        label: label,
        measure: customModel.value
    })
}
</script>

<style>

</style> 