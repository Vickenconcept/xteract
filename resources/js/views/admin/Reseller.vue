<template>
    <div class="mt-2">
        <div class="p-5 bg-white border border-gray-200 rounded-lg shadow">
            <div class="flex justify-between mb-4">
                <h1 class="text-xl font-semibold">Users</h1>
                <div class="flex gap-2">
                    <div class="w-full">
                        <input v-model="searchEmail" type="email" class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:text-sm sm:leading-6"
                        placeholder="Search Email"
                        required=""/>
                    </div>
                    <button type="button" @click="setNewUserForm" class="w-1/2 rounded-md bg-black text-white hover:text-white focus:outline-none focus:ring-0 focus:ring-white focus:ring-offset-0 focus:ring-offset-gray-800 px-4 py-2 text-sm">
                        <font-awesome-icon icon="fa-solid fa-plus" class="mr-1"/>
                        New user
                    </button>
                </div>
            </div>
            <hr>
            <div class="mt-40" v-if="loader == 3">
                <div class="text-center">
                    <font-awesome-icon icon="fa-solid fa-user" class="text-7xl"/>
                </div>
                <p class="text-center pt-4">You don't have any user added yet.</p>
            </div>

            <div class="mt-10" v-else-if="loader == 2">
                <UserList 
                :data="users.data" 
                :meta="users.meta" 
                :roles="roles.data" 
                @paginate="paginateUsers" 
                @delete="deleteUser"
                @update="updateUser"/>
            </div>
        </div>
        <NewUser 
        :show="showModal" 
        :roles="roles.data" 
        @updateShow="showModal = false" 
        @save="storeUser"/>
    </div>
</template>

<script setup>
import { ref, computed, onMounted, getCurrentInstance, watch } from 'vue';
import { useUserStore } from '../../stores/userStore';
import UserList from '../../components/admin/UserList.vue';
import NewUser from '../../components/admin/NewUser.vue';
import debounce from 'lodash.debounce'

const internalInstance = getCurrentInstance();
const userStore = useUserStore()
const users = computed(() => userStore.getUsers)
const roles = computed(() => userStore.getRoleSelect)

let showModal = ref(false)
let loader = ref(0)
let searchEmail = ref('')

const setNewUserForm = () => showModal.value = true

watch(searchEmail, debounce((newVal, oldVal) => {
    searchResellerUser({
        email: newVal
    })
}, 700))

function fetchUsers(){
    loader.value = 1
    internalInstance.appContext.config.globalProperties.$Progress.start()
    userStore.fetchResellerUsers(res => {
        if(res.status == 'success'){
            internalInstance.appContext.config.globalProperties.$Progress.finish()
            if(res.data.data.length){
                loader.value = 2
            }else{
                loader.value = 3
            }
        }else{
            internalInstance.appContext.config.globalProperties.$Progress.fail()
        }
    })
}

function searchResellerUser(params){
    internalInstance.appContext.config.globalProperties.$Progress.start()
    userStore.searchResellerUsers(params, res => {
        if(res.status == 'success')
            internalInstance.appContext.config.globalProperties.$Progress.finish()
        else
            internalInstance.appContext.config.globalProperties.$Progress.fail()
    })
}

function storeUser(payload){
    internalInstance.appContext.config.globalProperties.$Progress.start()
    userStore.storeUser(payload, res => {
        if(res.status == 'success'){
            internalInstance.appContext.config.globalProperties.$Progress.finish()
            userStore.fetchResellerUsers(() => {})
        }else{
            internalInstance.appContext.config.globalProperties.$Progress.fail()
        }
        showModal.value = false
    })
}

function updateUser(payload){
    internalInstance.appContext.config.globalProperties.$Progress.start()
    userStore.updateUser(payload, res => {
        if(res.status == 'success'){
            internalInstance.appContext.config.globalProperties.$Progress.finish()
            userStore.fetchResellerUsers(() => {})
        }else{
            internalInstance.appContext.config.globalProperties.$Progress.fail()
        }
    })
}

function deleteUser(id){
    internalInstance.appContext.config.globalProperties.$Progress.start()
    userStore.deleteUser(id, res => {
        if(res.status == 'success'){
            internalInstance.appContext.config.globalProperties.$Progress.finish()
            userStore.fetchResellerUsers(() => {})
        }else{
            internalInstance.appContext.config.globalProperties.$Progress.fail()
        }
    })
}

function paginateUsers(url){
    userStore.paginateUsers(url, res => {
        if(res.status == 'success')
            internalInstance.appContext.config.globalProperties.$Progress.finish()
        else
            internalInstance.appContext.config.globalProperties.$Progress.fail()
    })
}

onMounted(() => {
    fetchUsers()
    userStore.fetchResellerRoleSelect(() => {})
})
</script>

<style>

</style>