<template>
    <div>
        <div class="block p-5 bg-white border border-gray-200 rounded shadow dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
            <h2 class="font-medium">Recent Audience ({{ totalAudience }})</h2>
            <!-- {{ audience }} -->
            <div class="relative mt-3">
                <table class="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                    <tbody>
                        <tr v-for="item in audience" :key="item.id" class="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                            <th scope="row" :title="item.email" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                                {{helper._truncateString(item.email, 17)}}
                            </th>
                            <td class="px-2 py-4">
                                <button type="button" @click="deleteAudience(item.id)">
                                    <font-awesome-icon icon="fa-solid fa-trash-can" />
                                </button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <div class="mt-4">
                <router-link :to="{name: 'Audience'}" class="flex w-full justify-center rounded-md bg-gray-400 px-2.5 py-2 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-gray-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
                    <span>View all</span>
                </router-link>
            </div>
        </div>

        <DeleteConfirm 
        referer="audience"
        :show="showDelete"
        @updateShow="showDelete = false"
        @confirm="confirmDelete" />
    </div>
</template>

<script setup>
import { ref } from 'vue'
import DeleteConfirm from '../DeleteComfirm.vue'
import helper from '../../includes/helper'

const props = defineProps({
    totalAudience: Number,
    audience: Array
})

const emit = defineEmits(['deleteAudience'])

let showDelete = ref(false)
let audId = ref(null)

const deleteAudience = (id) => {
    showDelete.value = true
    audId.value = id
}

const confirmDelete = () => {
    emit('deleteAudience', audId.value)
}
</script>

<style>

</style>