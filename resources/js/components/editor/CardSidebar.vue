<template>
    <aside id="cards-sidebar" class="fixed top-0 left-[5.5rem] z-40 w-64 h-screen transition-transform -translate-x-full sm:translate-x-0" aria-label="Sidebar">
        <div class="h-full px-4 py-4 overflow-y-auto bg-gray-50 dark:bg-gray-800 editor-sidebar">
            <h3 class="text-gray-700 text-sm mt-2 mb-4 font-semibold">Cards</h3>
            <div class="mb-2" v-for="(item, i) in cards" :key="i">
                <button type="button" @click="addCardItem(item.label)" class="border rounded bg-white w-full py-2 px-3 flex gap-3 text-sm text-start hover:bg-[#F3E1FF] hover:text-black">
                    <font-awesome-icon :icon="item.icon" :class="`pt-1 ${item.iconColor}`"/> {{ item.label }}
                </button>
            </div>
        </div>
    </aside>
</template>

<script setup>
const emit = defineEmits(['addCardItem'])

const cards = [
    {label: 'X (Tweets)', icon: 'fa-brands fa-x-twitter', iconColor: 'text-black'},
    {label: 'Youtube', icon: 'fa-brands fa-youtube', iconColor: 'text-red-400'},
    {label: 'Amazon', icon: 'fa-solid fa-cart-shopping', iconColor: 'text-orange-400'},
    {label: 'Shopify Store', icon: 'fa-solid fa-store', iconColor: 'text-pink-400'},
    {label: 'Paypal', icon: 'fa-brands fa-paypal', iconColor: 'text-blue-400'},
    {label: 'Patreon', icon: 'fa-brands fa-patreon', iconColor: 'text-yellow-400'},
    {label: 'Buy me a coffee', icon: 'fa-solid fa-mug-hot', iconColor: 'text-red-400'},
    {label: 'Soundcloud', icon: 'fa-brands fa-soundcloud', iconColor: 'text-teal-400'},
    {label: 'Website', icon: 'fa-solid fa-globe', iconColor: 'text-purple-400'},
    {label: 'Blog', icon: 'fa-brands fa-blogger', iconColor: 'text-green-400'},
]

const addCardItem = (label) => {
    emit('addCardItem', {
        ref: 'card',
        label: label
    })
}
</script>

<style>

</style>