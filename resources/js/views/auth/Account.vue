<template>
    <div>
        <div class="mt-2">
            <div class="flex justify-between">
                <h1 class="text-xl font-semibold">Account settings</h1>
            </div>
        </div>
        <div class="grid grid-cols-12 gap-4 mt-4">
            <div class="col-span-6">
                <div class="block p-5 bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                    <h3 class="font-medium">Personal Information</h3>
                    <form @submit.prevent="updatePersonalInfo">
                        <div class="mt-4">
                            <TextField label="Name" v-model="user.name" placeholder="Name" />
                        </div>
                        <div class="mt-4">
                            <EmailField label="Email" v-model="user.email" placeholder="Email" :required="true"/>
                        </div>
                        <div class="mt-4">
                            <button type="submit" class="flex justify-center rounded-md bg-black px-4 py-2 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600" :disabled="isDisabled">
                                <span>Save</span>
                            </button>
                        </div>
                    </form>
                </div>
            </div>
            <div class="col-span-6">
                <div class="block p-5 bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                    <h3 class="font-medium">Password Update</h3>
                    <form @submit.prevent="updatePassword">
                        <div class="mt-4">
                            <PasswordField label="Current password" v-model="userPass.current_password" placeholder="Current password" :required="true"/>
                        </div>
                        <div class="mt-4">
                            <PasswordField label="New password" v-model="userPass.new_password" placeholder="New password" :required="true"/>
                        </div>
                        <div class="mt-4">
                            <PasswordField label="Confirm password" v-model="userPass.confirm_password" placeholder="Confirm password" :required="true"/>
                        </div>
                        <div class="mt-4">
                            <button type="submit" class="flex justify-center rounded-md bg-black px-4 py-2 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600" :disabled="isDisabled">
                                <span>Save</span>
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, getCurrentInstance, computed } from 'vue'
import { useBaseStore } from '../../stores'
import TextField from '../../components/fields/TextField.vue'
import EmailField from '../../components/fields/EmailField.vue'
import PasswordField from '../../components/fields/PasswordField.vue'

const store = useBaseStore()
const profile = computed(() => store.getUser)
const internalInstance = getCurrentInstance();

const user = ref({
    name: profile.value.data.name,
    email: profile.value.data.email,
});

const userPass = ref({
    current_password: '',
    new_password: '',
    confirm_password: '',
})

let isDisabled = ref(false);

const updatePersonalInfo = () => {
    internalInstance.appContext.config.globalProperties.$Progress.start();
    isDisabled.value = true;

    store.updateProfile(user.value, res => {
        if(res.status == 'success'){
            internalInstance.appContext.config.globalProperties.$Progress.finish();
        }else {
            internalInstance.appContext.config.globalProperties.$Progress.fail();
        }
        isDisabled.value = false;
    })
}

const updatePassword = () => {
    if (userPass.value.new_password !==  userPass.value.confirm_password) {;
        return false;
    }
    internalInstance.appContext.config.globalProperties.$Progress.start();
    isDisabled.value = true;

    store.updatePassword(userPass.value, res => {
        if(res.status == 'success'){
            internalInstance.appContext.config.globalProperties.$Progress.finish();

            isDisabled.value = false;
            userPass.value.current_password = '';
            userPass.value.new_password = '';
            userPass.value.confirm_password = '';
        }else {
            internalInstance.appContext.config.globalProperties.$Progress.fail();
            isDisabled.value = false;
        }
    })
}
</script>

<style>

</style>