<template>
    <div>
        <div class="font-semibold text-lg mb-3">Contacts</div>

        <ul class="flex flex-col space-y-2 overflow-auto h-screen">
            <li v-for="item in data" :key="item.id">
                <a @click="setUser(item)" 
                    class="flex items-center gap-x-3.5 py-2 px-2.5 text-sm text-gray-800 rounded-lg hover:bg-gray-100 focus:outline-none  dark:bg-neutral-700 dark:text-white" 
                    href="#"
                    :class="[item.id == selectedUser?.id ? 'font-bold bg-gray-300 focus:bg-gray-300':'bg-gray-100 focus:bg-gray-100']">
                    <img :src="`https://ui-avatars.com/api/?name=${item.username}&rounded=true&background=random`" class="w-8" alt="">
                    {{ item.username }}
                    {{ item.email }}
                </a>
            </li>
        </ul>
    </div>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
    data: Array
})

const emit = defineEmits(['setUser'])

let selectedUser = ref(null)

const setUser = (user) => {
    selectedUser.value = user
    emit('setUser', user)
}
</script>

<style>

</style>