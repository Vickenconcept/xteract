<template>
    <div class="min-h-full">
        <vue-progress-bar></vue-progress-bar>
        <Disclosure as="nav" class="bg-indigo-600" v-slot="{ open }">
            <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div class="flex h-16 items-center justify-between">
                    <div class="flex items-center">
                        <div class="flex-shrink-0">
                            <AuthLogo />
                        </div>
                        <div class="hidden md:block">
                            <div class="ml-10 flex items-baseline space-x-4">
                                <router-link v-for="item in navigation" 
                                    :key="item.name" 
                                    :to="{name: item.href}" 
                                    :class="[$route.name == item.href ? 'bg-indigo-800 text-white' : 'text-gray-300 hover:bg-indigo-700 hover:text-white', 'rounded-md px-3 py-2 text-sm font-medium']" :aria-current="item.current ? 'page' : undefined">
                                    {{ item.name }}
                                </router-link>
                                <router-link
                                    :to="{name: 'Reseller'}"
                                    :class="[$route.name == 'Reseller' ? 'bg-indigo-800 text-white' : 'text-gray-300 hover:bg-indigo-700 hover:text-white', 'rounded-md px-3 py-2 text-sm font-medium']">
                                    Reseller
                                </router-link>
                                <router-link v-if="authuser.roles[0].name == 'Admin'"
                                    :to="{name: 'User'}"
                                    :class="[$route.name == 'User' ? 'bg-indigo-800 text-white' : 'text-gray-300 hover:bg-indigo-700 hover:text-white', 'rounded-md px-3 py-2 text-sm font-medium']">
                                    Users
                                </router-link>
                            </div>
                        </div>
                    </div>
                    <div class="hidden md:block">
                        <div class="ml-4 flex items-center md:ml-6">
                            <router-link :to="{name: 'Template', query: {category: 'all'}}" class="relative rounded-md bg-indigo-800 text-white hover:text-white focus:outline-none focus:ring-0 focus:ring-white focus:ring-offset-0 focus:ring-offset-gray-800 px-4 py-2 text-sm">
                                <font-awesome-icon icon="fa-solid fa-plus" class="mr-1"/>
                                Create Interface
                            </router-link>

                            <!-- Notification -->
                            <!-- <button type="button" class="ml-3 relative rounded-full bg-indigo-800 p-1 text-white hover:text-white focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-800">
                                <span class="absolute -inset-1.5" />
                                <span class="sr-only">View notifications</span>
                                <BellIcon class="h-6 w-6" aria-hidden="true" />
                            </button> -->

                            <Menu as="div" class="relative">
                                <div>
                                    <MenuButton @click="fetchShortlistNotification" class="ml-3 relative bg-indigo-800 p-1 text-white hover:text-white flex max-w-xs items-center rounded-full text-sm focus:outline-none focus:ring-0 focus:ring-white focus:ring-offset-0 focus:ring-offset-gray-800">
                                        <span class="absolute -inset-1.5" />
                                        <span class="sr-only">Open user menu</span>
                                        <span>
                                            <BellIcon class="h-6 w-6" aria-hidden="true" />
                                            <div v-if="unseenNotification > 0" class="absolute border-gray-200 border-2 rounded-full right-0 top-0 bg-green-600 h-3 w-3"></div>
                                        </span>
                                    </MenuButton>
                                </div>
                                <transition enter-active-class="transition ease-out duration-100" enter-from-class="transform opacity-0 scale-95" enter-to-class="transform opacity-100 scale-100" leave-active-class="transition ease-in duration-75" leave-from-class="transform opacity-100 scale-100" leave-to-class="transform opacity-0 scale-95">
                                    <MenuItems class="absolute right-0 z-10 mt-2 w-[350px] origin-top-right rounded-md bg-white py-1 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                                        <div>
                                            <div class="border-b px-3 pt-2 pb-3 flex justify-between items-center">
                                                <span class="text-md text-gray-800 font-semibold">Notifications</span>
                                            </div>
                                            <div v-if="notificationLoader == 1" class="py-6 flex justify-center"> 
                                                <Spinner/> 
                                            </div>
                                            <div v-else-if="notificationLoader == 2">
                                                <ul class="h-96 overflow-auto" data-simplebar="">
                                                    <li v-for="item in shortlistNotification.data" :key="item.id"
                                                        class="px-3 py-2 border-b hover:bg-gray-100">
                                                        <router-link :to="{name: 'AppNotification'}">
                                                            <div class="flex justify-between">
                                                                <h5 class="mb-1 font-semibold capitalize">{{ item.type }}</h5>
                                                                <small class="flex gap-1">
                                                                    <span>
                                                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-3 mt-0.5">
                                                                        <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                                                                        </svg>
                                                                    </span>
                                                                    {{ item.daysAgo }}
                                                                </small>
                                                            </div>
                                                            <p class="mb-0">{{ item.message }}</p>
                                                        </router-link>
                                                    </li>
                                                </ul>
                                                <div class="border-top px-3 py-2 text-center">
                                                    <router-link :to="{name: 'AppNotification'}" class="text-gray-800 font-normal">
                                                        View all Notifications
                                                    </router-link>
                                                </div>
                                            </div>
                                            <div v-else-if="notificationLoader == 3" class="py-6 text-center">
                                                You have no new notifications
                                            </div>
                                        </div>
                                    </MenuItems>
                                </transition>
                            </Menu>
            
                            <!-- Profile dropdown -->
                            <Menu as="div" class="relative ml-3">
                                <div>
                                    <MenuButton class="relative flex max-w-xs items-center rounded-full bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-800">
                                        <span class="absolute -inset-1.5" />
                                        <span class="sr-only">Open user menu</span>
                                        <img class="h-8 w-8 rounded-full" :src="user.imageUrl" alt="" />
                                    </MenuButton>
                                </div>
                                <transition enter-active-class="transition ease-out duration-100" enter-from-class="transform opacity-0 scale-95" enter-to-class="transform opacity-100 scale-100" leave-active-class="transition ease-in duration-75" leave-from-class="transform opacity-100 scale-100" leave-to-class="transform opacity-0 scale-95">
                                    <MenuItems class="absolute right-0 z-10 mt-2 w-48 origin-top-right rounded-md bg-white py-1 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                                        <MenuItem v-for="item in userNavigation" :key="item.name" v-slot="{  }">
                                            <router-link :to="{name: item.href}" 
                                                :class="[$route.name == item.href ? 'bg-gray-100' : '', 'block px-4 py-2 text-sm text-gray-700']">
                                            <font-awesome-icon :icon="item.icon" class="mr-2"/> {{ item.name }}
                                            </router-link>
                                        </MenuItem>
                                        <MenuItem v-slot="{  }">
                                            <router-link :to="{name: 'Tutorial'}" class="block px-4 py-2 text-sm text-gray-700">
                                                <font-awesome-icon icon="fa-solid fa-chalkboard-user" class="mr-2"/> Tutorials
                                            </router-link>
                                        </MenuItem>
                                        <MenuItem v-slot="{  }">
                                            <a href="https://supremewebcustomercare.freshdesk.com" target="_blank" class="block px-4 py-2 text-sm text-gray-700">
                                                <font-awesome-icon icon="fa-solid fa-circle-question" class="mr-2"/> Support
                                            </a>
                                        </MenuItem>
                                        <MenuItem v-slot="{  }">
                                            <a href="#" @click="logout" class="block px-4 py-2 text-sm text-gray-700">
                                                <font-awesome-icon icon="fa-solid fa-right-from-bracket" class="mr-2"/> Logout
                                            </a>
                                        </MenuItem>
                                    </MenuItems>
                                </transition>
                            </Menu>
                        </div>
                    </div>
                    <div class="-mr-2 flex md:hidden">
                        <!-- Mobile menu button -->
                        <DisclosureButton class="relative inline-flex items-center justify-center rounded-md bg-gray-800 p-2 text-gray-400 hover:bg-gray-700 hover:text-white focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-800">
                            <span class="absolute -inset-0.5" />
                            <span class="sr-only">Open main menu</span>
                            <Bars3Icon v-if="!open" class="block h-6 w-6" aria-hidden="true" />
                            <XMarkIcon v-else class="block h-6 w-6" aria-hidden="true" />
                        </DisclosureButton>
                    </div>
                </div>
            </div>
    
            <DisclosurePanel class="md:hidden">
                <div class="space-y-1 px-2 pb-3 pt-2 sm:px-3">
                    <DisclosureButton v-for="item in navigation" :key="item.name" as="a" :href="item.href" :class="[item.current ? 'bg-gray-900 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white', 'block rounded-md px-3 py-2 text-base font-medium']" :aria-current="item.current ? 'page' : undefined">{{ item.name }}</DisclosureButton>
                </div>
                <div class="border-t border-gray-700 pb-3 pt-4">
                    <div class="flex items-center px-5">
                    <div class="flex-shrink-0">
                        <img class="h-10 w-10 rounded-full" :src="user.imageUrl" alt="" />
                    </div>
                    <div class="ml-3">
                        <div class="text-base font-medium leading-none text-white">{{ user.name }}</div>
                        <div class="text-sm font-medium leading-none text-gray-400">{{ user.email }}</div>
                    </div>
                    <button type="button" class="relative ml-auto flex-shrink-0 rounded-full bg-gray-800 p-1 text-gray-400 hover:text-white focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-800">
                        <span class="absolute -inset-1.5" />
                        <span class="sr-only">View notifications</span>
                        <BellIcon class="h-6 w-6" aria-hidden="true" />
                    </button>
                    </div>
                    <div class="mt-3 space-y-1 px-2">
                        <DisclosureButton v-for="item in userNavigation" :key="item.name" as="a" :href="item.href" class="block rounded-md px-3 py-2 text-base font-medium text-gray-400 hover:bg-gray-700 hover:text-white">{{ item.name }}</DisclosureButton>
                    </div>
                </div>
            </DisclosurePanel>
        </Disclosure>
  
        <!-- <header class="bg-white shadow">
            <div class="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
            <h1 class="text-3xl font-bold tracking-tight text-gray-900">Dashboard</h1>
            </div>
        </header> -->
        <main>
            <div class="mx-auto px-4 py-6 sm:px-6 lg:px-8 bg-gray-50 min-h-screen">
                <router-view></router-view>
            </div>
        </main>
    </div>
</template>

<script setup>
import { Disclosure, DisclosureButton, DisclosurePanel, Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/vue'
import { Bars3Icon, BellIcon, XMarkIcon } from '@heroicons/vue/24/outline'
import { useBaseStore } from '../../stores'
import { useRouter } from 'vue-router'
import { useNotificationStore } from '../../stores/NotificationStore';
import { computed, ref, onMounted } from 'vue';
import Spinner from '../Spinner.vue'
import AuthLogo from './AuthLogo.vue';

const store = useBaseStore()
const router = useRouter()

const notificationStore = useNotificationStore()
const unseenNotification = computed(() => notificationStore.getUnseenNotification)
const shortlistNotification = computed(() => notificationStore.getShortlistNotification)
let notificationLoader = ref(0)
const authuser = ref(store.getUser.data)

const user = {
    name: authuser.value.name,
    email: authuser.value.email,
    imageUrl: `https://ui-avatars.com/api/?name=${authuser.value.name}&background=fff`,
}
const navigation = [
    { name: 'Overview', href: 'Dashboard', current: true },
    { name: 'Audience', href: 'Audience', current: false },
    // { name: 'Schedules', href: 'Schedule', current: false },
    { name: 'Templates', href: 'Template', current: false },
    { name: 'Widgets', href: 'Widget', current: false },
    { name: 'Conversations', href: 'Conversation', current: false },
]
const userNavigation = [
    { name: 'Account', href: 'Account', icon: 'fa-solid fa-user' },
    { name: 'My Assets', href: 'MyAssets', icon: 'fa-solid fa-box-open' },
    { name: 'Integrations', href: 'Integration', icon: 'fa-solid fa-layer-group' },
]

const fetchShortlistNotification = () => {
    notificationLoader.value = 1
    notificationStore.fetchShortlistNotification(res => {
        if(res.status == 'success' && res.data.data.length){
            notificationLoader.value = 2
        }else{
            notificationLoader.value = 3
        }
    })
}

const logout = () => {
    store.logout(res => {
        if(res.status == 'success'){
            router.push({name: 'Login'})
        }
    })
}

onMounted(() => {
    notificationStore.fetchUnseenNotification(() => {})
})
</script>

<style>

</style>