<template>
    <div>
        <button type="button" @click="showCam" id="video_recording_btn" class="editor_btn flex w-full justify-center rounded-md bg-black px-2.5 py-2 text-sm font-semibold leading-6 text-white shadow-sm  focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black">
            <font-awesome-icon icon="fa-solid fa-camera" class="mr-1 mt-1"/>
            <span class="">Record From Cam</span>
        </button>

        <RecordCamModal 
        :show="showModal" 
        @updateShow="showModal = false" 
        @updatePresenterVideo="updatePresenterVideo"/>
    </div>
</template>

<script setup>
import { ref } from 'vue'
import RecordCamModal from './RecordCamModal.vue';

const emit = defineEmits(['updatePresenterVideo'])

let showModal = ref(false)

const showCam = () => {
    showModal.value = true
}

const updatePresenterVideo = data => {
    emit('updatePresenterVideo', data)
}
</script>

<style>

</style>