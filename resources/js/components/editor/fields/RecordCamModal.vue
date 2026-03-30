<template>
    <TransitionRoot as="template" :show="open">
        <Dialog class="relative" style="z-index: 3000" @close="open = false">
            <TransitionChild as="template" enter="ease-out duration-300" enter-from="opacity-0" enter-to="opacity-100" leave="ease-in duration-200" leave-from="opacity-100" leave-to="opacity-0">
                <div class="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" />
            </TransitionChild>
            <div class="fixed inset-0 z-10 w-screen overflow-y-auto">
                <div class="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
                    <TransitionChild as="template" enter="ease-out duration-300" enter-from="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95" enter-to="opacity-100 translate-y-0 sm:scale-100" leave="ease-in duration-200" leave-from="opacity-100 translate-y-0 sm:scale-100" leave-to="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95">
                        <DialogPanel class="relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-3xl">
                            <div class="bg-white px-4 pb-4 pt-5 sm:p-6 sm:pb-4">
                                <video id="myVideo" playsinline class="video-js vjs-default-skin w-full h-96">
                                    <p class="vjs-no-js">
                                        To view this video please enable JavaScript, or consider upgrading to a
                                        web browser that
                                        <a href="https://videojs.com/html5-video-support/" target="_blank">
                                            supports HTML5 video.
                                        </a>
                                    </p>
                                </video>
                            </div>
                            <div class="bg-gray-50 px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6">
                                <button type="button" class="inline-flex w-full justify-center rounded-md bg-gray-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-gray-500 sm:ml-2 sm:w-auto" 
                                @click.prevent="retakeVideo()"
                                :disabled="model.isRetakeDisabled"
                                id="btnRetake">Retake</button>

                                <button type="button" class="inline-flex w-full justify-center rounded-md bg-black px-3 py-2 text-sm font-semibold text-white shadow-sm  sm:ml-2 sm:w-auto" 
                                @click.prevent="submitVideo()"
                                :disabled="model.isSaveDisabled"
                                id="btnSave">{{ model.submitText }}</button>

                                <button type="button" class="inline-flex w-full justify-center rounded-md bg-black px-3 py-2 text-sm font-semibold text-white shadow-sm  sm:ml-2 sm:w-auto" 
                                @click.prevent="startRecording()"
                                :disabled="model.isStartRecording"
                                id="btnStart">Start Recording</button>
                            </div>
                        </DialogPanel>
                    </TransitionChild>
                </div>
            </div>
        </Dialog>
    </TransitionRoot>
</template>

<script setup>
import { onMounted, ref, watch } from 'vue'
import { Dialog, DialogPanel, DialogTitle, TransitionChild, TransitionRoot } from '@headlessui/vue'
import { useMyAssetStore } from '../../../stores/assetStore'

import 'video.js/dist/video-js.min.css';
import videojs from 'video.js';
import RecordRTC from 'recordrtc'
import 'videojs-record/dist/css/videojs.record.css';
import Record from 'videojs-record/dist/videojs.record.js';

import 'webrtc-adapter'
import FFmpegjsEngine from 'videojs-record/dist/plugins/videojs.record.ffmpegjs.js';
import helper from '../../../includes/helper';

const props = defineProps({
    show: Boolean,
})

const emit = defineEmits(['updateShow','updatePresenterVideo'])

const open = ref(props.show)
const assetStore = useMyAssetStore()

watch(() => props.show, (newVal, oldVal) => {
    if(newVal) {
        setTimeout(() => initVideoPlayer(), 1000)
        open.value = newVal
    }
})

let model = ref({
    player: null,
    retake: 0,
    isSaveDisabled: true,
    isStartRecording: false,
    isRetakeDisabled: true,
    submitText: 'Save',
    options: {
        controls: true,
        bigPlayButton: false,
        width: 500,
        height: 300,
        fluid: false,
        controlBar: {
            deviceButton: false,
            recordToggle: true,
            pipToggle: false
        },
        plugins: {
            record: {
                audio: false,
                video: true,
                maxLength: 10,
                debug: true
            }
        }
    }
})

watch(open, (newVal, oldVal) => {
    if(!newVal) {
        emit('updateShow')
        model.value.player.record().stopDevice();
        model.value.player = null
        model.value.isStartRecording = false;
    }
})

function startRecording() {
    model.value.isStartRecording = true;
    model.value.player.record().getDevice();
}

function retakeVideo() {
    model.value.isSaveDisabled = true;
    model.value.isRetakeDisabled = true;
    model.value.retake += 1;
    model.value.player.record().start();
    model.value.submitText = 'Save'
}

function submitVideo() {
    model.value.isSaveDisabled = true;
    model.value.isRetakeDisabled = true;

    var data = model.value.player.recordedData;

    // var formData = new FormData();
    // formData.append('video', data, data.name);

    model.value.submitText = "Uploading "+data.name;

    console.log('uploading recording:', data.name);
    model.value.player.record().stopDevice();

    // submit recorded video
    assetStore.uploadRecordedFile({
        'video': data,
        'name': data.name
    }, res => {
        if(res.status == 'success'){
            model.value.submitText = 'Upload Complete'
            emit('updatePresenterVideo', {
                file:res.data.data.filePath,
                cdnUrl: helper.cdnUrl
            })
        }else {
            model.value.submitText = 'Upload Failed'
        }
        
        model.value.isSaveDisabled = false;
        model.value.isRetakeDisabled = false;
    })
}

function initVideoPlayer(){
    model.value.player = videojs('myVideo', model.value.options, () => {
        // print version information at startup
        const msg = 'Using video.js ' + videojs.VERSION +
            ' with videojs-record ' + videojs.getPluginVersion('record');
        videojs.log(msg);

        console.log("videojs-record is ready!");
    })

    // error handling
    model.value.player.on('deviceError', () => {
        console.log('device error:', model.value.player.deviceErrorCode);
    });

    model.value.player.on('error', (element, error) => {
        console.error(error);
    });

    // user clicked the record button and started recording
    model.value.player.on('startRecord', () => {
        console.log('started recording!');
    });

    // user completed recording and stream is available
    model.value.player.on('finishRecord', () => {
        model.value.isSaveDisabled = false;
        if(model.value.retake == 0) {
            model.value.isRetakeDisabled = false;
        }
        // the blob object contains the recorded data that
        // can be downloaded by the user, stored on server etc.
        console.log('finished recording: ', model.value.player.recordedData);
    });
}

onMounted(() => {
    
})
</script>

<style>

</style>