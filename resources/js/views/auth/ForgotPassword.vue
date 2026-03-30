<template>
    <div>
        <span class="v178_97 w-full text-center px-20">Enter your email address and we'll send you an email with instructions to reset your password.</span>
        <span class="v178_98 text-center">Reset Password</span>
        <div class="text-sm v178_100 w-full" style="font-family: Work Sans; font-weight: Light; font-size: 12px;">
            <router-link :to="{name: 'Login'}" class="font-semibold text-indigo-600 hover:text-indigo-500">Login</router-link>
        </div>
        <form @submit.prevent="forgotPassword">
            <div class="v178_101 mt-10">
                <label for="email" class="block text-sm font-medium leading-6 text-gray-900" style="font-family: Work Sans; font-weight: Light; font-size: 12px;">Email</label>
                <div class="mt-2">
                    <input v-model="email" id="email" type="email" autocomplete="email" required="" class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-pink-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:text-sm sm:leading-6" placeholder="username@email.com" />
                </div>
            </div>
            <div class="v178_113">
                <button type="submit" style="background: linear-gradient(rgba(255,127,174,1), rgba(205,137,255,1));" class="flex w-full justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600" :disabled="config.isDisabled">
                    Reset
                </button>
            </div>
        </form>
    </div>
</template>

<script setup>
import { ref, reactive, getCurrentInstance } from 'vue';
import { useRouter } from 'vue-router';
import { useBaseStore } from '../../stores'
import GuestLogo from '../../components/layouts/GuestLogo.vue';

const store = useBaseStore()
const router = useRouter()
const internalInstance = getCurrentInstance();

let email = ref('');

const config = ref({
    errorMsg: '',
    successMsg: '',
    isDisabled: false
});

const forgotPassword = () => {
    config.value.isDisabled = true;
    internalInstance.appContext.config.globalProperties.$Progress.start();

    store.forgotPassword({email: email.value}, res => {
        if(res.status == 'success'){
            internalInstance.appContext.config.globalProperties.$Progress.finish();

            setTimeout(() => {
                router.push({name: 'ResetPassword', params: {email: email.value}});
            }, 3000);
        }else {
            internalInstance.appContext.config.globalProperties.$Progress.fail();
        }
        config.value.isDisabled = false;
    })
}
</script>

<style>

</style>