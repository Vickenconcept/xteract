<template>
    <div>
    <aside id="engage-sidebar" class="fixed top-0 left-[5.5rem] z-40 w-64 h-screen transition-transform -translate-x-full sm:translate-x-0" aria-label="Sidebar">
        <div class="h-full px-4 py-4 overflow-y-auto bg-gray-50 dark:bg-gray-800 editor-sidebar">
            <h3 class="text-gray-700 text-sm mt-2 mb-4 font-semibold">Engagements</h3>
            <div class="mb-2" v-for="(item, i) in engagements" :key="i">
                <button type="button" @click="addEngageItem(item.label)" class="border rounded bg-white w-full py-2 px-3 flex gap-3 text-sm text-start hover:bg-[#F3E1FF] hover:text-black">
                    <font-awesome-icon :icon="item.icon" :class="`pt-1 ${item.iconColor}`"/> {{ item.label }}
                </button>
            </div>
        </div>
    </aside>
    </div>
</template>

<script setup>
const emit = defineEmits(['addEngageItem'])

const engagements = [
    {label: 'Question', icon: 'fa-regular fa-comment-dots', iconColor: 'text-blue-400'},
    {label: 'Inquiry', icon: 'fa-regular fa-circle-question', iconColor: 'text-yellow-400'},
    {label: 'Survey', icon: 'fa-regular fa-thumbs-up', iconColor: 'text-pink-400'},
    {label: 'Presenter', icon: 'fa-solid fa-film', iconColor: 'text-purple-400'},
    {label: 'Contact us', icon: 'fa-regular fa-envelope', iconColor: 'text-blue-400'},
    {label: 'Request Callback', icon: 'fa-solid fa-phone-volume', iconColor: 'text-purple-400'},
    {label: 'Social media', icon: 'fa-solid fa-share-nodes', iconColor: 'text-red-400'},
    {label: 'Conversation', icon: 'fa-solid fa-video', iconColor: 'text-yellow-400'},
    {label: 'Feedback', icon: 'fa-regular fa-face-smile', iconColor: 'text-purple-400'},
    {label: 'Rating', icon: 'fa-regular fa-star', iconColor: 'text-yellow-400'},
    // {label: 'Open chat widget', icon: 'fa-regular fa-message', iconColor: 'text-pink-400'},
]

const addEngageItem = (label) => {
    emit('addEngageItem', {
        ref: 'engage',
        label: label
    })
}
</script>

<style>

</style>