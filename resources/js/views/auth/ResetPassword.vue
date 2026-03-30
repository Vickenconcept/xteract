<template>
    <div>
        <span class="v178_97 w-full text-center px-20">Enter your details to reset your password.</span>
        <span class="v178_98 text-center">Reset Password</span>

        <div class="text-sm v178_100 w-full flex gap-24" style="font-family: Work Sans; font-weight: Light; font-size: 12px;">
            <router-link :to="{name: 'ForgotPassword'}" class="font-semibold text-indigo-600 hover:text-indigo-500">Resend code</router-link>
            <vue-countdown 
                v-if="counting" 
                :time="600 * 1000" 
                @end="onCountdownEnd" 
                v-slot="{ minutes, seconds }">
                Expires in {{ minutes }} mins, {{ seconds }} secs.
            </vue-countdown>
        </div>
        <form @submit.prevent="resetPassword">
            <div class="v178_101">
                <label for="Verification-code" class="block text-sm font-medium leading-6 text-gray-900" style="font-family: Work Sans; font-weight: Light; font-size: 12px;">Verification code</label>
                <div class="mt-2">
                    <input v-model="user.verification_code" id="verification_code" type="number" required="" class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-pink-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:text-sm sm:leading-6" placeholder="Code" />
                </div>
            </div>
            <div class="v178_105">
                <label for="password" class="block text-sm font-medium leading-6 text-gray-900" style="font-family: Work Sans; font-weight: Light; font-size: 12px;">New Password</label>
                <div class="mt-2">
                    <input v-model="user.password" type="password" autocomplete="current-password" required="" class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-pink-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:text-sm sm:leading-6" placeholder="********" />
                </div>
            </div>
            
            <div class="v178_113">
                <button type="submit" style="background: linear-gradient(rgba(255,127,174,1), rgba(205,137,255,1));" class="flex w-full justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600" :disabled="isDisabled">
                    Complete
                </button>
            </div>
        </form>
    </div>
</template>

<script setup>
import { ref, reactive, getCurrentInstance, onMounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useBaseStore } from '../../stores'
import VueCountdown from '@chenfengyuan/vue-countdown';
import PasswordField from '../../components/fields/PasswordField.vue';
import GuestLogo from '../../components/layouts/GuestLogo.vue';

const store = useBaseStore()
const router = useRouter()
const route = useRoute()
const internalInstance = getCurrentInstance();
const state = reactive({
    reminder: null,
});
const counting = ref(false)

let user = reactive({
    email: route.params.email,
    password: '',
    password_confirmation: '',
    verification_code: null,
});
let isDisabled = ref(false);

const resetPassword = () => {
    internalInstance.appContext.config.globalProperties.$Progress.start()
    isDisabled.value = true;
    user.password_confirmation = user.password

    store.resetPassword(user, res => {
        isDisabled.value = false;

        if(res.status == 'success'){
            internalInstance.appContext.config.globalProperties.$Progress.finish()
            setTimeout(() => {
                router.push({name: 'Login'});
            }, 3000);
        }else {
            internalInstance.appContext.config.globalProperties.$Progress.fail()
        }
    })
}

const startCountdown = () => {
    counting.value = true
}

const onCountdownEnd = () => {
    counting.value = false
}

onMounted(() => {
    startCountdown()
})
</script>

<style>

</style>