<template>
    <div>
        <button type="button" @click="showForm" id="video_ai_generator_btn" class="editor_btn flex w-full justify-center rounded-md bg-black px-2.5 py-2 text-sm font-semibold leading-6 text-white shadow-sm  focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black">
            <font-awesome-icon icon="fa-solid fa-robot" class="mr-1 mt-1"/>
            <span class="">Generate Ai Video</span>
        </button>
        <AiGeneratorModal 
        :show="showAiModal" 
        @updateShow="showAiModal = false" 
        @updatePresenterVideo="updatePresenterVideo"/>
    </div>
</template>

<script setup>
import { ref } from 'vue'
import AiGeneratorModal from './AiGeneratorModal.vue'

const emit = defineEmits(['updatePresenterVideo'])

let showAiModal = ref(false)

const showForm = () => {
    showAiModal.value = true
}

const updatePresenterVideo = data => {
    emit('updatePresenterVideo', data)
}
</script>

<style>

</style>