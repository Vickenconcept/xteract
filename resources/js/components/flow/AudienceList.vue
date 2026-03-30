<template>
    <div>
        <div class="relative">
            <table class="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                <thead class="text-xs text-gray-700 uppercase bg-[#F3E1FF] dark:bg-indigo-700 dark:text-gray-400">
                    <tr>
                        <th scope="col" class="px-6 py-3">
                            Name
                        </th>
                        <th scope="col" class="px-6 py-3">
                            Email Address
                        </th>
                        <th scope="col" class="px-6 py-3">
                            Source
                        </th>
                        <th scope="col" class="px-6 py-3">
                            Date
                        </th>
                        <th scope="col" class="px-6 py-3"></th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="item in data" :key="item.id"
                        class="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                        <th scope="row" class="flex gap-2 px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                            <img :src="`https://ui-avatars.com/api/?name=${item.email}&background=random`" alt="" class="shrink-0 size-[38px] rounded-full">
                            <span class="mt-2">{{item.name}}</span>
                        </th>
                        <td class="px-6 py-4">
                            {{item.email}}
                        </td>
                        <td class="px-6 py-4 capitalize">
                            {{item.source}}
                        </td>
                        <td class="px-6 py-4">
                            {{ new Date(item.created_at).toLocaleDateString() }}
                        </td>
                        <td class="px-6 py-4">
                            <div class="flex gap-2">
                                <div>
                                    <el-tooltip
                                        class="box-item"
                                        effect="dark"
                                        content="Delete"
                                        placement="top"
                                    >
                                    <button type="button" @click="deleteAudience(item.id)" class="flex w-full justify-center rounded-md bg-[#F5F5F5] px-2.5 py-2 text-sm font-semibold leading-6 text-[#787878] shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
                                        <font-awesome-icon icon="fa-solid fa-trash-can"/>
                                    </button>
                                    </el-tooltip>
                                </div>

                            </div>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
        <!-- Pagination -->
        <div class="mt-6" v-if="data.length">
            <nav class="isolate inline-flex -space-x-px rounded-md shadow-sm" aria-label="Pagination">
                <a 
                v-for="(link, i) of meta.links" 
                :key="i"
                :disabled="!link.url"
                href="#"
                @click="paginate($event,link)"
                aria-current="page"
                class="relative inline-flex items-center px-4 py-2 border text-sm
                font-medium whitespace-nowrap"
                :class="[
                    link.active 
                    ? 'z-10 bg-indigo-50 border-indigo-500 text-indigo-600' 
                    : 'bg-white border-gray-300 text-gray-500 hover:bg-gray-50',
                    i === 0 ? 'rounded-l-md' : '',
                    i === meta.links.length - 1 ? 'rounded-r-md' : '',
                ]"
                v-html="link.label"
                >
                </a>
            </nav>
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
import DeleteConfirm from '../DeleteComfirm.vue';

const props = defineProps({
    data: Array,
    meta: Object
})

const emit = defineEmits(['paginate','deleteAudience'])

let showDelete = ref(false)
let audId = ref(null)

const deleteAudience = (id) => {
    showDelete.value = true
    audId.value = id
}

const confirmDelete = () => {
    emit('deleteAudience', audId.value)
}

const paginate = (ev, link) => {
    ev.preventDefault();
    if(!link.url || link.active) return;

    emit('paginate', link.url)
}
</script>

<style>

</style>