<template>
    <div>
        <div class="mb-2">
            <label class="block text-sm font-medium leading-6 text-gray-900">Search by keyword</label>
            <div class="flex gap-2 mt-2 ">
                <input type="text" class="slogan_form_input block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6" placeholder="E.g: Entertainment" />
                <div>
                    <button type="button" class="bg-indigo-600 px-3 py-1.5 text-white rounded slogan_form_btn">
                        <font-awesome-icon icon="fa-solid fa-magnifying-glass" class="slogan_btn_icon"/>
                        <span class="slogan_loader_icon hidden">
                            <Spinner fill="white"/>
                        </span>
                    </button>
                </div>
            </div>
        </div>
        <div class="text-end text-xs">
            <small><em>Powered by Shopify</em></small>
        </div>
        <div class="slogan_div result_div" style="display: none;">
            <div class="masonry_container slogan_result_holder result_holder" style="column-count: 2;"></div>
            <div>
                <button class="editor_btn slogan_show_more_btn show_more_btn flex w-full justify-center rounded-md bg-indigo-600 px-2.5 py-2 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600" alt="Show more">
                    <span class="slogan_show_more_btn_icon">Show more</span>
                    <span class="slogan_show_more_loader_icon hidden">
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