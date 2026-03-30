<template>
    <div>
        <div class="relative overflow-x-auto">
            <table class="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                <thead class="text-xs text-gray-700 uppercase bg-[#F3E1FF] dark:bg-indigo-700 dark:text-gray-400">
                    <tr>
                        <th scope="col" class="px-6 py-3">
                            Title
                        </th>
                        <th scope="col" class="px-6 py-3">
                            Email
                        </th>
                        <th scope="col" class="px-6 py-3">
                            Phone
                        </th>
                        <th scope="col" class="px-6 py-3">
                            Answer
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
                        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                            {{item.title}}
                        </th>
                        <td class="px-6 py-4">
                            {{item.email}}
                        </td>
                        <td class="px-6 py-4">
                            {{item.phone}}
                        </td>
                        <td class="px-3 py-4" v-if="item.message.includes('asset-upload')">
                            <a :href="helper.cdnUrl+'/'+item.message" target="_blank" rel="noopener noreferrer" class="text-indigo-500 hover:underline">
                                View Feedback
                            </a>
                        </td>
                        <td class="px-6 py-4" v-else>
                            {{item.message}}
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
                                    <button type="button" @click="deleteInteraction(item.id)" class="flex w-full justify-center rounded-md bg-[#F5F5F5] px-2.5 py-2.5 text-sm font-semibold leading-6 text-[#787878] shadow-sm  focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
                                        <font-awesome-icon icon="fa-solid fa-trash-can" />
                                    </button>
                                    </el-tooltip>
                                </div>
                                <div v-if="item.email">
                                    <el-tooltip
                                        class="box-item"
                                        effect="dark"
                                        content="Reply"
                                        placement="top"
                                    >
                                    <button type="button" @click="setInteractionItem(item)" class="flex w-full justify-center rounded-md bg-[#F5F5F5] px-2.5 py-1 text-xs font-semibold leading-6 text-[#787878] shadow-sm  focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
                                        Reply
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
                class="relative inline-flex items-center px-4 py-2 border text-sm font-medium whitespace-nowrap"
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

        <ReplyModal
        :referer="email"
        :show="showReply"
        @updateShow="showReply = false"
        @confirm="confirmReply"
        />
        <DeleteConfirm 
        referer="interaction"
        :show="showDelete"
        @updateShow="showDelete = false"
        @confirm="confirmDelete" />
    </div>
</template>

<script setup>
import { ref } from 'vue'
import DeleteConfirm from '../DeleteComfirm.vue';
import ReplyModal from './ReplyModal.vue';
import helper from '../../includes/helper';

const props = defineProps({
    data: Array,
    meta: Object
})

const emit = defineEmits(['paginate','deleteInteraction','confirmReply'])

let showDelete = ref(false)
let showReply = ref(false)
let intId = ref(null)
let email = ref(null)

const deleteInteraction = (id) => {
    showDelete.value = true
    intId.value = id
}

const setInteractionItem = (item) => {
    intId.value = item.id
    email.value = item.email
    showReply.value = true
}

const confirmDelete = () => {
    emit('deleteInteraction', intId.value)
}

const confirmReply = replyMessage => {
    emit('confirmReply', {
        replyMessage: replyMessage,
        id: intId.value
    })
}

const paginate = (ev, link) => {
    ev.preventDefault();
    if(!link.url || link.active) return;
    emit('paginate', link.url)
}
</script>

<style>

</style>