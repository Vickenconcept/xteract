<template>
    <div>
        <span class="v178_97 w-full text-center">Please Enter Your Details</span>
        <span class="v178_98">Signin to your Account</span>
        
        <div class="text-sm v178_100 w-full" style="font-family: Work Sans; font-weight: Light; font-size: 12px;">
            <router-link :to="{name: 'ForgotPassword'}" class="font-semibold text-indigo-600 hover:text-indigo-500">Forgot password?</router-link>
        </div>
        <form @submit.prevent="login">
            <div class="v178_101">
                <label for="email" class="block text-sm font-medium leading-6 text-gray-900" style="font-family: Work Sans; font-weight: Light; font-size: 12px;">Email</label>
                <div class="mt-2">
                    <input v-model="model.email" id="email" type="email" autocomplete="email" required="" class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-pink-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:text-sm sm:leading-6" placeholder="username@email.com" />
                </div>
            </div>
            <div class="v178_105">
                <label for="password" class="block text-sm font-medium leading-6 text-gray-900" style="font-family: Work Sans; font-weight: Light; font-size: 12px;">Password</label>
                <div class="mt-2">
                    <input v-model="model.password" id="password" type="password" autocomplete="current-password" required="" class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-pink-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:text-sm sm:leading-6" placeholder="********" />
                </div>
            </div>
            <div class="v178_113">
                <button type="submit" style="background: linear-gradient(rgba(255,127,174,1), rgba(205,137,255,1));" class="flex w-full justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600" :disabled="model.isDisabled">
                    Login
                </button>
            </div>
        </form>
    </div>
</template>

<script setup>
import { reactive, getCurrentInstance } from 'vue';
import { useRouter } from 'vue-router';
import { useBaseStore } from '../../stores'
import GuestLogo from '../../components/layouts/GuestLogo.vue';

const store = useBaseStore();
const router = useRouter();
const internalInstance = getCurrentInstance();

let model = reactive({
    email: '',
    password: '',
    remember: false,
    isDisabled: false,
});

const login = async () => {
    model.isDisabled = true
    internalInstance.appContext.config.globalProperties.$Progress.start();

    await store.login(model, (res) => {
        internalInstance.appContext.config.globalProperties.$Progress.finish();
        // router.push({name: 'Dashboard'})
        window.location.reload()
    })
    model.isDisabled = false
}
</script>

<style>

</style>