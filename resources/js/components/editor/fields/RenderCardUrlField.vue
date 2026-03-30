<template>
    <div class="">
        <label for="render-card-url-field" class="block text-sm font-medium leading-6 text-gray-900">
            Specify Your <span style="text-transform: capitalize;" class="activeElementType">{{ useSource }}</span> Link
        </label>
        <span style="display: none;" class="render_card_type">{{ useSource == 'X' ? 'twitter' : useSource }}</span>
        <input type="url" class="render_card_url mt-2 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:text-sm sm:leading-6" placeholder="Add your url..."/>
        <button type="button" @click="createMyCardBtn" class="createMyCardBtn flex w-full justify-center rounded-md bg-black mt-2 px-2.5 py-2 text-sm font-semibold leading-6 text-white shadow-sm  focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black" :disabled="isDisabled">
            <font-awesome-icon icon="fa-solid fa-plus" class="mr-1 mt-1"/>
            <span class="">Create my card</span>
        </button>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import { useEditorStore } from '../../../stores/editorStore';
import editorFunctool from '../../../includes/editor-functool';

const editorStore = useEditorStore()

const props = defineProps({
    useSource: String
})

const isDisabled = ref(false)

const createMyCardBtn = () => {
    isDisabled.value = true
    editorStore.fetchCardPost({
        source: props.useSource,
        url: document.querySelector('.render_card_url').value
    }, res => {
        if(res.status == 'success'){
            let response = res.data.data

            editorFunctool.render_card_meta(response.type, response.url, response.meta)
        }
        isDisabled.value = false
    })
}
</script>

<style>

</style>