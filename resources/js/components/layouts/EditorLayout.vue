<template>
    <div class="bg-gray-100">

        <button data-drawer-target="default-sidebar" data-drawer-toggle="default-sidebar" aria-controls="default-sidebar" type="button" class="inline-flex items-center p-2 mt-2 ms-3 text-sm text-gray-500 rounded-lg sm:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600">
            <span class="sr-only">Open sidebar</span>
            <svg class="w-6 h-6" aria-hidden="true" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                <path clip-rule="evenodd" fill-rule="evenodd" d="M2 4.75A.75.75 0 012.75 4h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 4.75zm0 10.5a.75.75 0 01.75-.75h7.5a.75.75 0 010 1.5h-7.5a.75.75 0 01-.75-.75zM2 10a.75.75 0 01.75-.75h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 10z"></path>
            </svg>
        </button>

        <aside id="default-sidebar" class="fixed top-0 left-0 z-40 h-screen transition-transform -translate-x-full sm:translate-x-0" aria-label="Sidebar">
            <div class="h-full px-3 py-4 overflow-y-auto bg-white dark:bg-gray-800">
                <ul class="space-y-2 font-medium">
                    <li>
                        <a href="#" @click="activeMenu = 'brick'"
                            :class="[
                                activeMenu == 'brick' ? 'bg-[#F3E1FF]' : '',
                                'flex justify-center p-2 text-black text-center rounded-lg dark:text-white hover:bg-[#F3E1FF] dark:hover:bg-indigo-700'
                            ]">
                            <div>
                                <svg class="w-5 h-5 text-teal-400 ml-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                                    <path stroke="currentColor" stroke-width="2" d="M3 11h18m-9 0v8m-8 0h16a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1Z"/>
                                </svg>
                                <div class="mt-2 text-sm">Brick</div>
                            </div>
                        </a>
                    </li>
                    <li>
                        <a href="#" @click="activeMenu = 'engage'"
                            :class="[
                                activeMenu == 'engage' ? 'bg-[#F3E1FF]' : '',
                                'flex justify-center p-2 text-black text-center rounded-lg dark:text-white hover:bg-[#F3E1FF] dark:hover:bg-indigo-700'
                            ]">
                            <div>
                                <svg class="ml-3" style="width: 23px; height: 23px;" xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" stroke-width="2" stroke="#FEB800" fill="none" stroke-linecap="round" stroke-linejoin="round">
                                    <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                                    <path d="M19 11v-2a2 2 0 0 0 -2 -2h-8a2 2 0 0 0 -2 2v8a2 2 0 0 0 2 2h2"></path>
                                    <path d="M13 13l9 3l-4 2l-2 4l-3 -9"></path>
                                    <line x1="3" y1="3" x2="3" y2="3.01"></line>
                                    <line x1="7" y1="3" x2="7" y2="3.01"></line>
                                    <line x1="11" y1="3" x2="11" y2="3.01"></line>
                                    <line x1="15" y1="3" x2="15" y2="3.01"></line>
                                    <line x1="3" y1="7" x2="3" y2="7.01"></line>
                                    <line x1="3" y1="11" x2="3" y2="11.01"></line>
                                    <line x1="3" y1="15" x2="3" y2="15.01"></line>
                                </svg>
                                <div class="mt-2 text-sm">Engage</div>
                            </div>
                        </a>
                    </li>
                    <li>
                        <a href="#" @click="activeMenu = 'card'"
                            :class="[
                                activeMenu == 'card' ? 'bg-[#F3E1FF]' : '',
                                'flex justify-center p-2 text-black text-center rounded-lg dark:text-white hover:bg-[#F3E1FF] dark:hover:bg-indigo-700'
                            ]">
                            <div>
                                <span>
                                    <svg class="w-5 h-5 text-pink-400 ml-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                                    <path fill-rule="evenodd" d="M4.857 3A1.857 1.857 0 0 0 3 4.857v4.286C3 10.169 3.831 11 4.857 11h4.286A1.857 1.857 0 0 0 11 9.143V4.857A1.857 1.857 0 0 0 9.143 3H4.857Zm10 0A1.857 1.857 0 0 0 13 4.857v4.286c0 1.026.831 1.857 1.857 1.857h4.286A1.857 1.857 0 0 0 21 9.143V4.857A1.857 1.857 0 0 0 19.143 3h-4.286Zm-10 10A1.857 1.857 0 0 0 3 14.857v4.286C3 20.169 3.831 21 4.857 21h4.286A1.857 1.857 0 0 0 11 19.143v-4.286A1.857 1.857 0 0 0 9.143 13H4.857ZM18 14a1 1 0 1 0-2 0v2h-2a1 1 0 1 0 0 2h2v2a1 1 0 1 0 2 0v-2h2a1 1 0 1 0 0-2h-2v-2Z" clip-rule="evenodd"/>
                                    </svg>
                                </span>
                                <div class="mt-2 text-sm">Cards</div>
                            </div>
                        </a>
                    </li>
                    <li>
                        <a href="#" @click="activeMenu = 'layout'"
                            :class="[
                                activeMenu == 'layout' ? 'bg-[#F3E1FF]' : '',
                                'flex justify-center p-2 text-black text-center rounded-lg dark:text-white hover:bg-[#F3E1FF] dark:hover:bg-indigo-700'
                            ]">
                            <div>
                                <span>
                                    <svg class="w-5 h-5 text-purple-400 ml-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M5 3a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2H5Zm14 18a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h4ZM5 11a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-6a2 2 0 0 0-2-2H5Zm14 2a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h4Z"/>
                                    </svg>
                                </span>
                                <div class="mt-2 text-sm">Layout</div>
                            </div>
                        </a>
                    </li>
                </ul>
                <div class="fixed bottom-2" v-if="$route.name == 'FlowEdit'">
                    <ul class="space-y-2 font-medium">
                        <li>
                            <router-link :to="{name: 'FlowSummary', params: {flowId: $route.params.id}}" class="flex justify-center p-2 text-black text-center rounded-lg dark:text-white hover:bg-[#F3E1FF] dark:hover:bg-[#F3E1FF]">
                                <div>
                                    <font-awesome-icon icon="fa-solid fa-left-long" class="w-5 h-5 text-blue-400" />
                                    <div class="text-sm">Back</div>
                                </div>
                            </router-link>
                        </li>
                    </ul>
                </div>
                <div class="fixed bottom-2" v-else>
                    <ul class="space-y-2 font-medium">
                        <li>
                            <router-link :to="{name: 'Template'}" class="flex justify-center p-2 text-black text-center rounded-lg dark:text-white hover:bg-[#F3E1FF] dark:hover:bg-[#F3E1FF]">
                                <div>
                                    <font-awesome-icon icon="fa-solid fa-left-long" class="w-5 h-5 text-blue-400" />
                                    <div class="text-sm">Back</div>
                                </div>
                            </router-link>
                        </li>
                    </ul>
                </div>
            </div>
        </aside>

        <div class="bg-gray-100 p-4 min-h-screen">
            <slot :activeMenu="activeMenu"></slot>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue'

const emit = defineEmits(['addItemToBoard'])

let activeMenu = ref('brick')

</script>

<style>

</style>