<template>
    <div>
        <div class="mb-2">
            <label for="textContent" class="block text-sm font-medium leading-6 text-gray-900">Search by keyword</label>
            <div class="flex gap-2 mt-2 ">
                <input type="text" class="unsplash_form_input block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:text-sm sm:leading-6" placeholder="E.g: Beverage" />
                
                <div>
                    <button type="button" class="bg-black px-3 py-1.5 text-white rounded unsplash_form_btn">
                        <font-awesome-icon icon="fa-solid fa-magnifying-glass" class="unsplash_btn_icon"/>
                        <span class="unsplash_loader_icon hidden">
                            <Spinner fill="white"/>
                        </span>
                    </button>
                </div>
            </div>
        </div>
        <div class="text-end text-xs">
            <small><em>Powered by Unsplash</em></small>
        </div>

        <div class="unsplash_div result_div" style="display: none;">
            <div class="masonry_container unsplash_result_holder result_holder" style="column-count: 2;"></div>
            <div>
                <button class="editor_btn unsplash_show_more_btn show_more_btn flex w-full justify-center rounded-md bg-black px-2.5 py-2 text-sm font-semibold leading-6 text-white shadow-sm  focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black" alt="Show more">
                    <span class="unsplash_show_more_btn_icon">Show more</span>
                    <span class="unsplash_show_more_loader_icon hidden">
                        <Spinner fill="white"/>
                    </span>
                </button>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import Spinner from '../../Spinner.vue';

// const emit = defineEmits(['useUnsplashAsset'])

// function use_this_asset(type, assetItem){
//     emit('useUnsplashAsset', {
//         item: assetItem,
//         type: type
//     })
// }
</script>

<style>

</style>