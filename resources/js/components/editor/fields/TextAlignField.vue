<template>
    <div>
        <label for="textAlign" class="block text-sm font-medium leading-6 text-gray-900">Text Align</label>
        <div class="flex gap-2 mt-2">
            <div v-for="(item, i) in textAligns" :key="i" @click="setAlignment(item)"
            class="default_pick_color text_alignment text-white text-center text-lg bg-black rounded capitalize">
                <el-tooltip
                    class="box-item"
                    effect="dark"
                    :content="item.label"
                    placement="top"
                >
                    <span v-if="item.align == 'break-spaces'" class="flex justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6 mt-1">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M3 4.5h14.25M3 9h9.75M3 13.5h9.75m4.5-4.5v12m0 0-3.75-3.75M17.25 21 21 17.25" />
                        </svg>
                    </span>
                    <font-awesome-icon v-else :icon="`fa-solid ${item.icon}`" class="mt-1"/>
                </el-tooltip>
            </div>
        </div>
    </div>
</template>

<script setup>
const emit = defineEmits(['setAlignment'])

const textAligns = [
    {align: 'left', icon: 'fa-align-left', label: 'Algin left'},
    {align: 'center', icon: 'fa-align-center', label: 'Algin center'},
    {align: 'right', icon: 'fa-align-right', label: 'Algin right'},
    {align: 'justify', icon: 'fa-align-justify', label: 'Justify'},
    {align: 'break-spaces', icon: '', label: 'Wrap'},
]

const setAlignment = data => {
    emit('setAlignment', data)
}
</script>

<style>

</style>