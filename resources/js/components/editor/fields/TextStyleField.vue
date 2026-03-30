<template>
    <div>
        <label for="textStyle" class="block text-sm font-medium leading-6 text-gray-900">Text Style</label>
        <div class="flex gap-2 mt-2">
            <div @click="textStyle('font-weight', 'bold')"
                class="default_pick_color text-white text-center bg-black rounded capitalize"
                style="margin: 0px; display: flex; justify-content: center; align-items: center;">
                <svg style="width: 23px" xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" stroke-width="1.5" stroke="#ffffff" fill="none" stroke-linecap="round" stroke-linejoin="round">
                    <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                    <path d="M7 5h6a3.5 3.5 0 0 1 0 7h-6z"></path>
                    <path d="M13 12h1a3.5 3.5 0 0 1 0 7h-7v-7"></path>
                </svg>
            </div>
            <div @click="textStyle('font-style', 'italic')"
                class="default_pick_color text-white text-center bg-black rounded capitalize"
                style="margin: 0px; margin-left:10px; display: flex; justify-content: center; align-items: center;">
                <svg style="width: 23px" xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" stroke-width="1.5" stroke="#ffffff" fill="none" stroke-linecap="round" stroke-linejoin="round">
                    <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                    <line x1="11" y1="5" x2="17" y2="5"></line>
                    <line x1="7" y1="19" x2="13" y2="19"></line>
                    <line x1="14" y1="5" x2="10" y2="19"></line>
                </svg>
            </div>
            <div @click="textStyle('text-decoration', 'underline')"
                class="default_pick_color text-white text-center bg-black rounded capitalize"
                style="margin: 0px; margin-left:10px; display: flex; justify-content: center; align-items: center;">
                <svg style="width: 23px" xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" stroke-width="1.5" stroke="#ffffff" fill="none" stroke-linecap="round" stroke-linejoin="round">
                    <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                    <line x1="6" y1="20" x2="18" y2="20"></line>
                    <path d="M8 5v6a4 4 0 0 0 8 0v-6"></path>
                </svg>
            </div>
            <div @click="textStyle('text-decoration', 'line-through')"
                class="default_pick_color text-white text-center bg-black rounded capitalize"
                style="margin: 0px; margin-left:10px; display: flex; justify-content: center; align-items: center;">
                <svg style="width: 23px" xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" stroke-width="1.5" stroke="#ffffff" fill="none" stroke-linecap="round" stroke-linejoin="round">
                    <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <path d="M16 6.5a4 2 0 0 0 -4 -1.5h-1a3.5 3.5 0 0 0 0 7"></path>
                    <path d="M16.5 16a3.5 3.5 0 0 1 -3.5 3h-1.5a4 2 0 0 1 -4 -1.5"></path>
                </svg>
            </div>
            <div @click="textStyle('text-transform', 'uppercase')"
                class="default_pick_color text-white text-center bg-black rounded capitalize"
                style="margin: 0px; margin-left:10px; display: flex; justify-content: center; align-items: center;">
                <svg style="width: 23px" xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" stroke-width="1.5" stroke="#ffffff" fill="none" stroke-linecap="round" stroke-linejoin="round">
                    <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                    <circle cx="18" cy="16" r="3"></circle>
                    <line x1="21" y1="13" x2="21" y2="19"></line>
                    <path d="M3 19v-10a4 4 0 0 1 4 -4a4 4 0 0 1 4 4v10"></path>
                    <line x1="3" y1="13" x2="11" y2="13"></line>
                </svg>
            </div>
        </div>
    </div>
</template>

<script setup>
const emit = defineEmits(['updateField'])

function textStyle (type, style) {
    emit('updateField', {
        type: type, 
        style: style
    })
}
</script>

<style>

</style>