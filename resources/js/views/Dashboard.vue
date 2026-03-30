<template>
    <div>
        <div class="grid grid-cols-12 gap-3">
            <div class="col-span-3">
                <div class="block max-w-sm p-5 bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                    <div class="flex justify-between font-normal text-grey-900">
                        <div>
                            <div class="bg-[#F3E1FF] p-2 rounded-lg">
                                <!-- <font-awesome-icon icon="fa-solid fa-table-list" class="text-white w-6 h-6"/> -->
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                    <g clip-path="url(#clip0_204_484)">
                                        <path d="M0.988052 11.542C1.63538 11.425 2.30216 11.3639 2.9832 11.3639C5.69078 11.3639 8.17279 12.3296 10.1036 13.9353" stroke="#BA78EA" stroke-width="1.71429" stroke-linecap="round" stroke-linejoin="round"/>
                                        <path d="M8.70233 18.221H2.70233C2.24768 18.221 1.81164 18.0403 1.49015 17.7189C1.16866 17.3974 0.988052 16.9613 0.988052 16.5067V2.79242C0.988052 2.33775 1.16866 1.90173 1.49015 1.58023C1.81164 1.25874 2.24768 1.07812 2.70233 1.07812H16.4166C16.8713 1.07812 17.3073 1.25874 17.6289 1.58023C17.9503 1.90173 18.131 2.33775 18.131 2.79242V8.79242" stroke="#BA78EA" stroke-width="1.71429" stroke-linecap="round" stroke-linejoin="round"/>
                                        <path d="M10.8452 9.64961C12.0287 9.64961 12.988 8.69021 12.988 7.50675C12.988 6.32327 12.0287 5.36389 10.8452 5.36389C9.66173 5.36389 8.70233 6.32327 8.70233 7.50675C8.70233 8.69021 9.66173 9.64961 10.8452 9.64961Z" stroke="#BA78EA" stroke-width="1.71429" stroke-linecap="round" stroke-linejoin="round"/>
                                        <path d="M12.5821 18.1078C11.9805 18.003 11.9805 17.1394 12.5821 17.0348C14.7616 16.6556 16.495 14.9956 16.9681 12.8345L17.0044 12.6689C17.1345 12.0743 17.9812 12.0706 18.1164 12.664L18.1605 12.8571C18.6511 15.0079 20.3849 16.6539 22.5585 17.032C23.1631 17.1372 23.1631 18.0053 22.5585 18.1105C20.3849 18.4885 18.6511 20.1346 18.1605 22.2855L18.1164 22.4785C17.9812 23.0718 17.1345 23.0682 17.0044 22.4736L16.9681 22.308C16.495 20.1469 14.7616 18.4868 12.5821 18.1078Z" stroke="#BA78EA" stroke-width="1.71429" stroke-linecap="round" stroke-linejoin="round"/>
                                    </g>
                                    <defs>
                                        <clipPath id="clip0_204_484">
                                        <rect width="24" height="24" fill="white"/>
                                        </clipPath>
                                    </defs>
                                </svg>
                            </div>
                        </div>
                        <div class="text-lg">Interface created</div>
                    </div>
                    <div class="mt-4 font-bold text-2xl text-[#ED7FB5] text-end">{{ dashboardReport.flows }}</div>
                </div>
            </div>
            <div class="col-span-3">
                <div class="block max-w-sm p-5 bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                    <div class="flex justify-between font-normal text-grey-900">
                        
                        <div>
                            <div class="bg-[#F3E1FF] p-2 rounded-lg">
                                <!-- <font-awesome-icon icon="fa-solid fa-code" class="text-white w-6 h-6"/> -->
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                <path d="M17.8504 4.08469L20.9252 7.15949L17.8504 10.2343L14.7756 7.15949L17.8504 4.08469ZM9.5278 4.60621V8.95222H5.18179V4.60621H9.5278ZM20.3928 15.4712V19.8172H16.0468V15.4712H20.3928ZM9.5278 15.4712V19.8172H5.18179V15.4712H9.5278ZM17.8504 1.00989L11.7008 7.14863L17.8504 13.2982L24 7.14863L17.8504 1.00989ZM11.7008 2.43321H3.00879V11.1252H11.7008V2.43321ZM22.5658 13.2982H13.8738V21.9902H22.5658V13.2982ZM11.7008 13.2982H3.00879V21.9902H11.7008V13.2982Z" fill="#BA78EA"/>
                                </svg>
                            </div>
                        </div>
                        <div class="text-lg">
                            Total Widgets
                        </div>
                    </div>
                    <div class="mt-4 font-bold text-2xl text-[#ED7FB5] text-end">{{ dashboardReport.widgets }}</div>
                </div>
            </div>
            <div class="col-span-3">
                <div class="block max-w-sm p-5 bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                    <div class="flex justify-between font-normal text-grey-900">
                        <div>
                            <div class="bg-[#F3E1FF] p-2 rounded-lg">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                <path d="M8.37485 2.48972C7.31102 2.48972 6.29076 2.91233 5.53851 3.66457C4.78627 4.41682 4.36366 5.43708 4.36366 6.50091C4.36366 7.56474 4.78627 8.585 5.53851 9.33725C6.29076 10.0895 7.31102 10.5121 8.37485 10.5121C9.43868 10.5121 10.4589 10.0895 11.2112 9.33725C11.9634 8.585 12.386 7.56474 12.386 6.50091C12.386 5.43708 11.9634 4.41682 11.2112 3.66457C10.4589 2.91233 9.43868 2.48972 8.37485 2.48972ZM2.35807 6.50091C2.35807 4.90516 2.99198 3.37477 4.12035 2.2464C5.24871 1.11804 6.7791 0.484131 8.37485 0.484131C9.9706 0.484131 11.501 1.11804 12.6294 2.2464C13.7577 3.37477 14.3916 4.90516 14.3916 6.50091C14.3916 8.09666 13.7577 9.62705 12.6294 10.7554C11.501 11.8838 9.9706 12.5177 8.37485 12.5177C6.7791 12.5177 5.24871 11.8838 4.12035 10.7554C2.99198 9.62705 2.35807 8.09666 2.35807 6.50091ZM15.2219 2.24604C15.3151 2.15281 15.4257 2.07884 15.5474 2.02838C15.6692 1.97791 15.7996 1.95194 15.9314 1.95194C16.0632 1.95194 16.1937 1.97791 16.3154 2.02838C16.4372 2.07884 16.5478 2.15281 16.6409 2.24604C17.1997 2.80477 17.643 3.4681 17.9454 4.19815C18.2479 4.92821 18.4035 5.71069 18.4035 6.50091C18.4035 7.29113 18.2479 8.07361 17.9454 8.80367C17.643 9.53372 17.1997 10.1971 16.6409 10.7558C16.5477 10.8489 16.4371 10.9229 16.3154 10.9733C16.1937 11.0237 16.0632 11.0497 15.9314 11.0497C15.7997 11.0497 15.6692 11.0237 15.5475 10.9733C15.4257 10.9229 15.3151 10.8489 15.2219 10.7558C15.1288 10.6626 15.0549 10.552 15.0044 10.4303C14.954 10.3085 14.9281 10.1781 14.9281 10.0463C14.9281 9.91454 14.954 9.78406 15.0044 9.66233C15.0549 9.5406 15.1288 9.42999 15.2219 9.33682C15.9739 8.58461 16.3964 7.56453 16.3964 6.50091C16.3964 5.43729 15.9739 4.41721 15.2219 3.665C15.1287 3.57187 15.0547 3.46127 15.0043 3.33953C14.9538 3.2178 14.9278 3.08731 14.9278 2.95552C14.9278 2.82374 14.9538 2.69325 15.0043 2.57151C15.0547 2.44977 15.1287 2.33918 15.2219 2.24604ZM15.9259 15.2824C15.9906 15.0246 16.1549 14.8031 16.3828 14.6664C16.6106 14.5297 16.8835 14.489 17.1413 14.5534C18.473 14.8863 19.3164 15.7367 19.8007 16.7074C20.27 17.645 20.4084 18.6929 20.4084 19.5373C20.4084 19.8032 20.3028 20.0583 20.1147 20.2464C19.9266 20.4344 19.6716 20.5401 19.4056 20.5401C19.1397 20.5401 18.8846 20.4344 18.6965 20.2464C18.5085 20.0583 18.4028 19.8032 18.4028 19.5373C18.4028 18.8784 18.2905 18.1705 18.0077 17.6039C17.74 17.0694 17.3288 16.6673 16.6549 16.4988C16.3972 16.4341 16.1756 16.2698 16.0389 16.042C15.9022 15.8141 15.8616 15.5402 15.9259 15.2824ZM4.86506 16.5289C3.60154 16.5289 2.35807 17.7453 2.35807 19.5373C2.35807 19.8032 2.25242 20.0583 2.06436 20.2464C1.8763 20.4344 1.62123 20.5401 1.35527 20.5401C1.08932 20.5401 0.834251 20.4344 0.64619 20.2464C0.458129 20.0583 0.352478 19.8032 0.352478 19.5373C0.352478 16.8979 2.25077 14.5233 4.86506 14.5233H11.8846C14.4989 14.5233 16.3972 16.8979 16.3972 19.5373C16.3972 19.8032 16.2916 20.0583 16.1035 20.2464C15.9155 20.4344 15.6604 20.5401 15.3944 20.5401C15.1285 20.5401 14.8734 20.4344 14.6853 20.2464C14.4973 20.0583 14.3916 19.8032 14.3916 19.5373C14.3916 17.7453 13.1482 16.5289 11.8846 16.5289H4.86506Z" fill="#BA78EA"/>
                                </svg>
                            </div>
                        </div>
                        <div class="text-lg">
                            Total Contacts
                        </div>
                    </div>
                    <div class="mt-4 font-bold text-2xl text-[#ED7FB5] text-end">{{ dashboardReport.schedule }}</div>
                </div>
            </div>
            <div class="col-span-3">
                <div class="block max-w-sm p-5 bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                    <div class="flex justify-between font-normal text-grey-900">
                        <div>
                            <div class="bg-[#F3E1FF] p-2 rounded-lg">
                                <!-- <font-awesome-icon icon="fa-solid fa-user-group" class="text-white w-6 h-6"/> -->
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                <path d="M10.1873 23.75C10.1873 23.3811 10.2601 23.0159 10.4015 22.6752C10.543 22.3345 10.7503 22.0251 11.0116 21.7647C11.2729 21.5043 11.583 21.2981 11.9242 21.1578C12.2654 21.0175 12.6309 20.946 12.9998 20.9473C13.3682 20.946 13.7332 21.0176 14.0738 21.158C14.4145 21.2984 14.724 21.5048 14.9845 21.7653C15.245 22.0258 15.4514 22.3353 15.5918 22.6759C15.7322 23.0166 15.8038 23.3816 15.8025 23.75" stroke="#BA78EA" stroke-width="1.5625" stroke-miterlimit="10"/>
                                <path d="M11.1252 17.1974C11.1252 17.6947 11.3228 18.1716 11.6744 18.5232C12.026 18.8748 12.503 19.0724 13.0002 19.0724C13.4975 19.0724 13.9744 18.8748 14.3261 18.5232C14.6777 18.1716 14.8752 17.6947 14.8752 17.1974C14.8752 16.7001 14.6777 16.2232 14.3261 15.8716C13.9744 15.5199 13.4975 15.3224 13.0002 15.3224C12.503 15.3224 12.026 15.5199 11.6744 15.8716C11.3228 16.2232 11.1252 16.7001 11.1252 17.1974Z" stroke="#BA78EA" stroke-width="1.5625" stroke-miterlimit="10"/>
                                <path d="M17.6776 23.75C17.6776 23.3811 17.7504 23.0159 17.8919 22.6752C18.0333 22.3345 18.2407 22.0251 18.502 21.7647C18.7633 21.5043 19.0734 21.2981 19.4146 21.1578C19.7557 21.0175 20.1212 20.946 20.4901 20.9473C21.2334 20.9473 21.9463 21.2426 22.4719 21.7682C22.9976 22.2938 23.2928 23.0067 23.2928 23.75" stroke="#BA78EA" stroke-width="1.5625" stroke-miterlimit="10"/>
                                <path d="M18.6152 17.1974C18.6152 17.6947 18.8128 18.1716 19.1644 18.5232C19.516 18.8748 19.993 19.0724 20.4902 19.0724C20.9875 19.0724 21.4644 18.8748 21.8161 18.5232C22.1677 18.1716 22.3652 17.6947 22.3652 17.1974C22.3652 16.7001 22.1677 16.2232 21.8161 15.8716C21.4644 15.5199 20.9875 15.3224 20.4902 15.3224C19.993 15.3224 19.516 15.5199 19.1644 15.8716C18.8128 16.2232 18.6152 16.7001 18.6152 17.1974Z" stroke="#BA78EA" stroke-width="1.5625" stroke-miterlimit="10"/>
                                <path d="M2.70715 23.75C2.70715 23.0067 3.00244 22.2938 3.52806 21.7682C4.05367 21.2426 4.76656 20.9473 5.50989 20.9473C5.87877 20.946 6.24428 21.0175 6.58545 21.1578C6.92662 21.2981 7.23674 21.5043 7.49804 21.7647C7.75933 22.0251 7.96665 22.3345 8.10811 22.6752C8.24957 23.0159 8.32239 23.3811 8.32239 23.75" stroke="#BA78EA" stroke-width="1.5625" stroke-miterlimit="10"/>
                                <path d="M3.63489 17.1974C3.63489 17.6947 3.83243 18.1716 4.18406 18.5232C4.53569 18.8748 5.01261 19.0724 5.50989 19.0724C6.00717 19.0724 6.48408 18.8748 6.83571 18.5232C7.18734 18.1716 7.38489 17.6947 7.38489 17.1974C7.38489 16.7001 7.18734 16.2232 6.83571 15.8716C6.48408 15.5199 6.00717 15.3224 5.50989 15.3224C5.01261 15.3224 4.53569 15.5199 4.18406 15.8716C3.83243 16.2232 3.63489 16.7001 3.63489 17.1974Z" stroke="#BA78EA" stroke-width="1.5625" stroke-miterlimit="10"/>
                                <path d="M1.76953 2.22668H24.2305" stroke="#BA78EA" stroke-width="1.5625" stroke-miterlimit="10"/>
                                <path d="M3.64429 13.4572V2.22668H22.3552V13.4572" stroke="#BA78EA" stroke-width="1.5625" stroke-miterlimit="10"/>
                                <path d="M9.25952 10.6444L12.0623 7.84167L13.9373 9.71667L16.74 6.90417" stroke="#BA78EA" stroke-width="1.5625" stroke-miterlimit="10"/>
                                </svg>
                            </div>
                        </div>
                        <div class="text-lg">
                            Total Audience
                        </div>
                    </div>
                    <div class="mt-4 font-bold text-2xl text-[#ED7FB5] text-end">{{ dashboardReport.audience }}</div>
                </div>
            </div>

        </div>
        <div class="mt-40" v-if="flowLoader == 0 || flowLoader == 3">
            <div class="text-center">
                <font-awesome-icon icon="fa-solid fa-shapes" class="text-7xl text-[#ED7FB5]"/>
            </div>
            <p class="text-center pt-4">You don't have any interface created yet.</p>
        </div>

        <FlowList v-if="flowLoader == 2" 
        :data="flows.data" 
        :meta="flows.meta" 
        @duplicate="duplicateFlow"
        @delete="deleteFlow"
        @paginate="paginate"/>
    </div>
</template>

<script setup>
import { computed, onMounted, ref, getCurrentInstance } from 'vue'
import { useBaseStore } from '../stores';
import { useFlowStore } from '../stores/flowStore';
import FlowList from '../components/FlowList.vue';

const internalInstance = getCurrentInstance();
const store = useBaseStore()
const dashboardReport = computed(() => store.getDashboardCardStats)
const flowStore = useFlowStore()
const flows = computed(() => flowStore.getFlows)

let flowLoader = ref(0)

const getFlows = () => {
    flowLoader.value = 1
    flowStore.fetchFlows(null, res => {
        if(res.data.data.length)
            flowLoader.value = 2
        else
            flowLoader.value = 3
    })
}

const saveChanges = data => {
    flowStore.updateFlow({}, res => {

    })
}

const duplicateFlow = id => {
    internalInstance.appContext.config.globalProperties.$Progress.start()
    flowStore.duplicateFlow(id, res => {
        if(res.status == 'success'){
            flowLoader.value = 1
            internalInstance.appContext.config.globalProperties.$Progress.finish()
            flowStore.fetchFlows(null, res => {
                if(res.data.data.length)
                    flowLoader.value = 2
                else
                    flowLoader.value = 3
            })
        }else {
            internalInstance.appContext.config.globalProperties.$Progress.fail()
        }
    })
}

const deleteFlow = id => {
    internalInstance.appContext.config.globalProperties.$Progress.start()
    flowStore.deleteFlow(id, res => {
        if(res.status == 'success'){
            internalInstance.appContext.config.globalProperties.$Progress.finish()
            flowStore.fetchFlows(null, res => {
                if(res.data.data.length)
                    flowLoader.value = 2
                else
                    flowLoader.value = 3
            })
        }else {
            internalInstance.appContext.config.globalProperties.$Progress.fail()
        }
    })
}

const paginate = (url) => {
    flowStore.paginateFlow(url)
}

onMounted(() => {
    store.fetchDashboardCardStats()
    getFlows()
})
</script>

<style>

</style>