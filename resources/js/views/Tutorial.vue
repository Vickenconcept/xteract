<template>
    <div>
        <div class="mt-2">
            <div class="flex justify-between">
                <h1 class="text-2xl font-bold">Tutorials</h1>
            </div>
        </div>
        <div class="md:grid grid-cols-12 gap-10 mt-6 pb-40">
            <div v-for="item in tutorials" :key="item.name" class="max-w-sm bg-white rounded-lg border border-gray-200 shadow-md col-span-3 h-auto">
                <a :href="item.url" data-fancybox="gallery">
                    <img class="rounded-t-lg w-full" 
                        :src="item.thumbnail" 
                        alt="">
                </a>
                <div class="p-3">
                    <a href="#">
                        <h5 class="text-lg font-semibold 
                            tracking-tight text-gray-900">
                            {{item.name}}
                        </h5>
                    </a>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { onMounted, onUnmounted } from "vue";
import { Fancybox } from "@fancyapps/ui";
import "@fancyapps/ui/dist/fancybox/fancybox.css";

onMounted(() => {
    Fancybox.bind('[data-fancybox="gallery"]', {
    // Your custom options
    });
})

onUnmounted(() => {
    Fancybox.destroy();
})

const tutorials = [
    {
        name: 'Manage Interface',
        url: 'https://vimeo.com/1058570075',
        thumbnail: 'https://i.vimeocdn.com/video/1984753408-b1075b561d2b2ad58f9ceeabb5b4bbe0e989d548bb6601ce7fd2a1bd0d20f7a7-d_640x360'
    },
    {
        name: 'Manage Widget',
        url: 'https://vimeo.com/1058573189',
        thumbnail: 'https://i.vimeocdn.com/video/1984753408-b1075b561d2b2ad58f9ceeabb5b4bbe0e989d548bb6601ce7fd2a1bd0d20f7a7-d_640x360'
    },
    {
        name: 'Integrations',
        url: 'https://vimeo.com/1058573077',
        thumbnail: 'https://i.vimeocdn.com/video/1984753408-b1075b561d2b2ad58f9ceeabb5b4bbe0e989d548bb6601ce7fd2a1bd0d20f7a7-d_640x360'
    },
    {
        name: 'Conversation',
        url: 'https://vimeo.com/1058573007',
        thumbnail: 'https://i.vimeocdn.com/video/1984755435-9e3f72df027a0c3935e34ba0d56fa099911229d07eb4cc3f25d9c2a34611535a-d_640x360'
    },
]
</script>

<style>

</style>