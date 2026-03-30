<template>
    <div>
        <div class="mb-2">
            <label for="giphy-keyword" class="block text-sm font-medium leading-6 text-gray-900">Search by keyword</label>
            <div class="mt-2">
                <div class="flex gap-2">
                    <input type="text" class="giphy_form_input block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:text-sm sm:leading-6" placeholder="E.g: Running guy" />
                    
                    <select class="editor_giphy_type_field giphy_form_type block rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-pink-300 w-xs sm:text-sm sm:leading-6">
                        <option value="gifs">GIF</option>
                        <option value="stickers">Sticker</option>
                    </select>
                </div>
                <div class="mt-2">
                    <button type="button" class="w-full bg-black px-3 py-1.5 text-white rounded giphy_form_btn">
                        <span class="giphy_btn_icon">
                            <font-awesome-icon icon="fa-solid fa-magnifying-glass"/> Search
                        </span>
                        <span class="giphy_loader_icon hidden">
                            <Spinner fill="white"/>
                        </span>
                    </button>
                </div>
            </div>
        </div>
        <div class="text-end text-xs">
            <small><em>Powered by Giphy</em></small>
        </div>
        <div class="giphy_div result_div" style="display: none;">
            <div class="masonry_container giphy_result_holder result_holder" style="column-count: 2;"></div>
            <div>
                <button class="editor_btn giphy_show_more_btn show_more_btn flex w-full justify-center rounded-md bg-black px-2.5 py-2 text-sm font-semibold leading-6 text-white shadow-sm  focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black" alt="Show more">
                    <span class="giphy_show_more_btn_icon">Show more</span>
                    <span class="giphy_show_more_loader_icon hidden">
                        <Spinner fill="white"/>
                    </span>
                </button>
            </div>
        </div>
    </div>
</template>

<script setup>
import Spinner from '../../Spinner.vue';
</script>

<style>

</style>