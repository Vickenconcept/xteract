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
                            Package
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
                            {{item.name}}
                        </th>
                        <td class="px-6 py-4">
                            {{item.email}}
                        </td>
                        <td class="px-6 py-4">
                            {{item.role}}
                        </td>
                        <td class="px-6 py-4">
                            {{item.createdAt}}
                        </td>
                        <td>
                            <div v-if="item.role != 'Admin'">
                                <div class="flex gap-2">
                                    <div>
                                        <el-tooltip
                                            class="box-item"
                                            effect="dark"
                                            content="Update"
                                            placement="top"
                                        >
                                            <button type="button" @click="setUser(item)" class="flex w-full justify-center rounded-md bg-[#F5F5F5] px-2.5 py-2 text-sm font-semibold leading-6 text-[#787878] shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
                                                <font-awesome-icon icon="fa-solid fa-pen-to-square"/>
                                            </button>
                                        </el-tooltip>
                                    </div>
                                    <div>
                                        <el-tooltip
                                            class="box-item"
                                            effect="dark"
                                            content="Delete"
                                            placement="top"
                                        >
                                            <button type="button" @click="deleteUser(item.id)" class="flex w-full justify-center rounded-md bg-[#F5F5F5] px-2.5 py-2 text-sm font-semibold leading-6 text-[#787878] shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
                                                <font-awesome-icon icon="fa-solid fa-trash-can"/>
                                            </button>
                                        </el-tooltip>
                                    </div>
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

        <EditUser 
        :data="model" 
        :show="showEdit"
        :roles="roles"
        @updateShow="showEdit = false"
        @update="update" />

        <DeleteConfirm 
        referer="user"
        :show="showDelete"
        @updateShow="showDelete = false"
        @confirm="confirmDelete" />
    </div>
</template>

<script setup>
import { ref } from 'vue'
import DeleteConfirm from '../DeleteComfirm.vue';
import EditUser from './EditUser.vue';

const props = defineProps({
    data: Array,
    meta: Object,
    roles: Array
})

const emit = defineEmits(['paginate','delete','update'])

let showDelete = ref(false)
let uid = ref(null)
let model = ref({
    id: null,
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
    new_role: '',
})
let showEdit = ref(false)

const setUser = (data) => {
    model.value.id = data.id
    model.value.name = data.name
    model.value.email = data.email
    model.value.new_role = data.role_id
    model.value.old_role = data.role_id
    showEdit.value = true
}

const deleteUser = (id) => {
    showDelete.value = true
    uid.value = id
}

const update = data => {
    emit('update', data)
    showEdit.value = false
}

const confirmDelete = () => {
    emit('delete', uid.value)
}

const paginate = (ev, link) => {
    ev.preventDefault();
    if(!link.url || link.active) return;

    emit('paginate', link.url)
}
</script>

<style>

</style>