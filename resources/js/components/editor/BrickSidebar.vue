<template>
    <aside id="bricks-sidebar" class="fixed top-0 left-[5.5rem] z-40 w-64 h-screen transition-transform -translate-x-full sm:translate-x-0" aria-label="Sidebar">
        <div class="h-full px-4 py-4 overflow-y-auto bg-gray-50 dark:bg-gray-800 editor-sidebar">
            <h3 class="text-gray-700 text-sm mt-2 mb-4 font-semibold">Popular</h3>
            <div class="mb-2" v-for="(item, i) in popularBricks" :key="i">
                <button v-if="!item.other" type="button" @click="addBrickItem(item.label)" class="border rounded bg-white w-full py-2 px-3 flex gap-3 text-sm text-start hover:bg-[#F3E1FF] hover:text-black board-element">
                    <font-awesome-icon :icon="`fa-solid ${item.icon}`" :class="`pt-1 ${item.iconColor}`"/> {{ item.label }}
                </button>
                <button v-else type="button" @click="addBrickItem(item.label)" class="border rounded bg-white w-full py-2 px-3 flex gap-3 text-sm text-start hover:bg-[#F3E1FF] hover:text-black board-element">
                    <font-awesome-icon :icon="`fa-solid ${item.icon}`" :class="`pt-1 ${item.iconColor}`"/>
                    <span>{{ item.label }} <em class="text-[10px]">{{ item.other }}</em></span>
                </button>
            </div>

            <h3 class="text-gray-700 text-sm mt-4 font-semibold mb-2">All Bricks</h3>
            <div class="mb-2" v-for="(item, i) in allBricks" :key="i">
                <button v-if="!item.other" type="button" @click="addBrickItem(item.label)" class="border rounded bg-white w-full py-2 px-3 flex gap-3 text-sm text-start hover:bg-[#F3E1FF] hover:text-black board-element">
                    <font-awesome-icon :icon="`fa-solid ${item.icon}`" :class="`pt-1 ${item.iconColor}`"/> {{ item.label }}
                </button>
                <button v-else type="button" @click="addBrickItem(item.label)" class="border rounded bg-white w-full py-2 px-3 flex gap-3 text-sm text-start hover:bg-[#F3E1FF] hover:text-black board-element">
                    <font-awesome-icon :icon="`fa-solid ${item.icon}`" :class="`pt-1 ${item.iconColor}`"/>
                    <span>{{ item.label }} <em class="text-[10px]">{{ item.other }}</em></span>
                </button>
            </div>
        </div>
    </aside>
</template>

<script setup>
const emit = defineEmits(['addBrickItem'])

const popularBricks = [
    {label: 'Text', icon: 'fa-font', iconColor: 'text-blue-400', other: null},
    {label: 'Image', icon: 'fa-image', iconColor: 'text-green-400', other: '(Powered by Unsplash)'},
    {label: 'Video', icon: 'fa-video', iconColor: 'text-pink-400', other: '(Powered by Pexels)'},
    {label: 'Shape', icon: 'fa-shapes', iconColor: 'text-yellow-400', other: null},
    {label: 'Button', icon: 'fa-square', iconColor: 'text-purple-400', other: null},
]

const allBricks = [
    {label: 'Text', icon: 'fa-font', iconColor: 'text-blue-400', other: null},
    {label: 'Image', icon: 'fa-image', iconColor: 'text-green-400', other: '(Powered by Unsplash)'},
    {label: 'Video', icon: 'fa-video', iconColor: 'text-pink-400', other: '(Powered by Pexels)'},
    {label: 'Shape', icon: 'fa-shapes', iconColor: 'text-yellow-400', other: null},
    {label: 'Emoji', icon: 'fa-face-smile-wink', iconColor: 'text-yellow-400', other: null},
    {label: 'Giphy', icon: 'fa-heart', iconColor: 'text-purple-400', other: '(Powered by Giphy)'},
    {label: 'Blob', icon: 'fa-braille', iconColor: 'text-red-400', other: null},
    {label: 'Audio', icon: 'fa-music', iconColor: 'text-blue-400', other: '(Powered by Freesound)'},
    {label: 'Icon', icon: 'fa-fire-flame-curved', iconColor: 'text-purple-400', other: null},
    {label: 'Sticker', icon: 'fa-crown', iconColor: 'text-pink-400', other: null},
    {label: 'Gesture', icon: 'fa-hand', iconColor: 'text-teal-400', other: null},
    {label: 'illustration', icon: 'fa-pen-ruler', iconColor: 'text-green-400', other: null},
    {label: 'Frame', icon: 'fa-crop-simple', iconColor: 'text-yellow-400', other: null},
    {label: 'Logo', icon: 'fa-helicopter-symbol', iconColor: 'text-red-400', other: null},
    {label: 'Button', icon: 'fa-square', iconColor: 'text-pink-400', other: null},
    {label: 'Pattern', icon: 'fa-cubes-stacked', iconColor: 'text-purple-400', other: null},
    // {label: 'Slogan', icon: 'fa-outdent', iconColor: 'text-green-400', other: '(Powered by Shopify)'},
    {label: 'People', icon: 'fa-user-group', iconColor: 'text-blue-400', other: null},
    {label: 'Product', icon: 'fa-cart-shopping', iconColor: 'text-yellow-400', other: null},
    {label: 'Scribble', icon: 'fa-water', iconColor: 'text-red-400', other: null},
    {label: 'Animoji', icon: 'fa-person-running', iconColor: 'text-teal-400', other: null},
]

const addBrickItem = (label) => {
    emit('addBrickItem', {
        ref: 'brick',
        label: label
    })
}
</script>

<style>

</style>