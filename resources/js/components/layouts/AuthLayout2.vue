<template>
    <div>
        <vue-progress-bar></vue-progress-bar>
        <!-- ========== HEADER ========== -->
        <header class="sticky top-0 inset-x-0 flex flex-wrap md:justify-start md:flex-nowrap z-[48] w-full bg-white border-b text-sm py-2.5 lg:ps-[260px] dark:bg-neutral-800 dark:border-neutral-700">
            <nav class="px-4 sm:px-6 flex basis-full items-center w-full mx-auto">
            <div class="me-5 lg:me-0 lg:hidden">
                <!-- Logo -->
                <router-link class="flex-none rounded-md text-xl inline-block font-semibold focus:outline-none focus:opacity-80" :to="{name: 'Dashboard'}" aria-label="Preline">
                    <img src="/components/images/Xteract.png" alt="" class="w-28 h-auto" width="116" height="32">
                </router-link>
                <!-- End Logo -->
        
                <div class="lg:hidden ms-1">
        
                </div>
            </div>
        
            <div class="w-full flex items-center justify-end ms-auto md:justify-between gap-x-1 md:gap-x-3">
        
                <div class="hidden md:block">
                <!-- Search Input -->
                <div class="relative">
                    <div class="absolute inset-y-0 start-0 flex items-center pointer-events-none z-20 ps-3.5">
                        <!-- <svg class="shrink-0 size-4 text-gray-400 dark:text-white/60" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg> -->
                    </div>
                    <!-- <input type="text" class="py-2 ps-10 pe-16 block w-full bg-white border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500 focus:ring-blue-500 disabled:opacity-50 disabled:pointer-events-none dark:bg-neutral-800 dark:border-neutral-700 dark:text-neutral-400 dark:placeholder:text-neutral-400 dark:focus:ring-neutral-600" placeholder="Search"> -->
                    <div class="hidden absolute inset-y-0 end-0 flex items-center pointer-events-none z-20 pe-1">
                        <!-- <button type="button" class="inline-flex shrink-0 justify-center items-center size-6 rounded-full text-gray-500 hover:text-blue-600 focus:outline-none focus:text-blue-600 dark:text-neutral-500 dark:hover:text-blue-500 dark:focus:text-blue-500" aria-label="Close">
                            <span class="sr-only">Close</span>
                            <svg class="shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/></svg>
                        </button> -->
                    </div>
                    <div class="absolute inset-y-0 end-0 flex items-center pointer-events-none z-20 pe-3 text-gray-400">
                        <!-- <svg class="shrink-0 size-3 text-gray-400 dark:text-white/60" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3"/></svg>
                        <span class="mx-1">
                            <svg class="shrink-0 size-3 text-gray-400 dark:text-white/60" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
                        </span>
                        <span class="text-xs">/</span> -->
                    </div>
                </div>
                <!-- End Search Input -->
                </div>
        
                <div class="flex flex-row items-center justify-end gap-1">
                    <!-- <button type="button" class="md:hidden size-[38px] relative inline-flex justify-center items-center gap-x-2 text-sm font-semibold rounded-full border border-transparent text-gray-800 hover:bg-gray-100 focus:outline-none focus:bg-gray-100 disabled:opacity-50 disabled:pointer-events-none dark:text-white dark:hover:bg-neutral-700 dark:focus:bg-neutral-700">
                        <svg class="shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                        <span class="sr-only">Search</span>
                    </button> -->
                    
                    <router-link :to="{name: 'Template', query: {category: 'all'}}" class="flex gap-1 relative rounded-md bg-indigo-800 text-white hover:text-white focus:outline-none focus:ring-0 focus:ring-white focus:ring-offset-0 focus:ring-offset-gray-800 px-4 py-2 text-sm theme-btn-bg" style="border-radius: 8.347px;">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                            <g clip-path="url(#clip0_204_577)">
                                <path d="M17.25 1.21729H2.30437C1.55399 1.21729 0.945679 1.82559 0.945679 2.57598V17.5216C0.945679 18.272 1.55399 18.8803 2.30437 18.8803H17.25C18.0004 18.8803 18.6087 18.272 18.6087 17.5216V2.57598C18.6087 1.82559 18.0004 1.21729 17.25 1.21729Z" stroke="white" stroke-width="1.3587" stroke-linecap="round" stroke-linejoin="round"/>
                                <path d="M0.945679 5.29346H18.6087" stroke="white" stroke-width="1.3587" stroke-linecap="round" stroke-linejoin="round"/>
                                <path d="M13.1739 12.0869H6.38043" stroke="white" stroke-width="1.3587" stroke-linecap="round" stroke-linejoin="round"/>
                                <path d="M9.77716 8.69019V15.4837" stroke="white" stroke-width="1.3587" stroke-linecap="round" stroke-linejoin="round"/>
                            </g>
                            <defs>
                                <clipPath id="clip0_204_577">
                                <rect width="19.0217" height="19.0217" fill="white" transform="translate(0.266296 0.538086)"/>
                                </clipPath>
                            </defs>
                        </svg>
                        Create Interface
                    </router-link>

                    <!-- Notification dropdown -->
                    <div class="hs-dropdown relative inline-flex">
                        <button id="hs-dropdown-notification" @click="fetchShortlistNotification" type="button" class="hs-dropdown-toggle size-[38px] relative inline-flex justify-center items-center gap-x-2 text-sm font-semibold rounded-full border border-transparent text-gray-800 hover:bg-gray-100 focus:outline-none focus:bg-gray-100 disabled:opacity-50 disabled:pointer-events-none dark:text-white dark:hover:bg-neutral-700 dark:focus:bg-neutral-700">
                            <svg class="shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>
                            <span class="sr-only">Notifications</span>
                            <div v-if="unseenNotification > 0" class="absolute border-gray-200 border-2 rounded-full right-2 top-1 bg-green-600 h-3 w-3"></div>
                        </button>

                        <div class="hs-dropdown-menu transition-[opacity,margin] duration hs-dropdown-open:opacity-100 opacity-0 hidden min-w-80 bg-white shadow-md rounded-lg mt-2 dark:bg-neutral-800 dark:border dark:border-neutral-700 dark:divide-neutral-700 after:h-4 after:absolute after:-bottom-4 after:start-0 after:w-full before:h-4 before:absolute before:-top-4 before:start-0 before:w-full" role="menu" aria-orientation="vertical" aria-labelledby="hs-dropdown-notification">
                            <div class="py-3 px-5 bg-[#F3E1FF] rounded-t-lg dark:bg-neutral-700">
                                <p class="text-sm font-medium text-gray-800 dark:text-neutral-200">Notifications</p>
                            </div>
                            <div class="p-1.5 space-y-0.5">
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
                        </div>
                    </div>
        
                    <!-- <button type="button" class="size-[38px] relative inline-flex justify-center items-center gap-x-2 text-sm font-semibold rounded-full border border-transparent text-gray-800 hover:bg-gray-100 focus:outline-none focus:bg-gray-100 disabled:opacity-50 disabled:pointer-events-none dark:text-white dark:hover:bg-neutral-700 dark:focus:bg-neutral-700">
                        <svg class="shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
                        <span class="sr-only">Activity</span>
                    </button> -->
        
                    <!-- Account dropdown -->
                    <div class="hs-dropdown [--placement:bottom-right] relative inline-flex">
                        <button id="hs-dropdown-account" type="button" class="size-[38px] inline-flex justify-center items-center gap-x-2 text-sm font-semibold rounded-full border border-transparent text-gray-800 focus:outline-none disabled:opacity-50 disabled:pointer-events-none dark:text-white" aria-haspopup="menu" aria-expanded="false" aria-label="Dropdown">
                            <img class="shrink-0 size-[38px] rounded-full" :src="user.imageUrl" alt="Avatar">
                        </button>
            
                        <div class="hs-dropdown-menu transition-[opacity,margin] duration hs-dropdown-open:opacity-100 opacity-0 hidden min-w-60 bg-white shadow-md rounded-lg mt-2 dark:bg-neutral-800 dark:border dark:border-neutral-700 dark:divide-neutral-700 after:h-4 after:absolute after:-bottom-4 after:start-0 after:w-full before:h-4 before:absolute before:-top-4 before:start-0 before:w-full" role="menu" aria-orientation="vertical" aria-labelledby="hs-dropdown-account">
                            <div class="py-3 px-5 bg-[#F3E1FF] rounded-t-lg dark:bg-neutral-700">
                                <p class="text-sm text-gray-500 dark:text-neutral-500">{{ user.name }}</p>
                                <p class="text-sm font-medium text-gray-800 dark:text-neutral-200">{{ user.email }}</p>
                            </div>
                            <div class="p-1.5 space-y-0.5">
                                <router-link :to="{name: 'Account'}" class="flex items-center gap-x-3.5 py-2 px-3 rounded-lg text-sm text-gray-800 hover:bg-gray-100 focus:outline-none focus:bg-gray-100 dark:text-neutral-400 dark:hover:bg-neutral-700 dark:hover:text-neutral-300 dark:focus:bg-neutral-700 dark:focus:text-neutral-300">
                                    <svg class="shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                                    Account
                                </router-link>
                                <router-link :to="{name: 'Tutorial'}" class="flex items-center gap-x-3.5 py-2 px-3 rounded-lg text-sm text-gray-800 hover:bg-gray-100 focus:outline-none focus:bg-gray-100 dark:text-neutral-400 dark:hover:bg-neutral-700 dark:hover:text-neutral-300 dark:focus:bg-neutral-700 dark:focus:text-neutral-300">
                                <font-awesome-icon icon="fa-solid fa-chalkboard-user" class="shrink-0 size-4"/> 
                                    Tutorial
                                </router-link>
                                <a href="https://supremewebcustomercare.freshdesk.com" target="_blank" class="flex items-center gap-x-3.5 py-2 px-3 rounded-lg text-sm text-gray-800 hover:bg-gray-100 focus:outline-none focus:bg-gray-100 dark:text-neutral-400 dark:hover:bg-neutral-700 dark:hover:text-neutral-300 dark:focus:bg-neutral-700 dark:focus:text-neutral-300">
                                    <font-awesome-icon icon="fa-solid fa-circle-question" class="shrink-0 size-4"/>
                                    Support
                                </a>
                                <a href="#" @click="logout" class="flex items-center gap-x-3.5 py-2 px-3 rounded-lg text-sm text-gray-800 hover:bg-gray-100 focus:outline-none focus:bg-gray-100 dark:text-neutral-400 dark:hover:bg-neutral-700 dark:hover:text-neutral-300 dark:focus:bg-neutral-700 dark:focus:text-neutral-300">
                                    <font-awesome-icon icon="fa-solid fa-right-from-bracket"/>
                                    Logout
                                </a>
                            </div>
                        </div>
                    </div>
                    <!-- End Dropdown -->
                </div>
            </div>
            </nav>
        </header>
        <!-- ========== END HEADER ========== -->
        
        <!-- ========== MAIN CONTENT ========== -->
        <div class="-mt-px">
            <!-- Breadcrumb -->
            <div class="sticky top-0 inset-x-0 z-20 bg-white border-y px-4 sm:px-6 lg:px-8 lg:hidden dark:bg-neutral-800 dark:border-neutral-700">
            <div class="flex items-center py-2">
                <!-- Navigation Toggle -->
                <button type="button" class="size-8 flex justify-center items-center gap-x-2 border border-gray-200 text-gray-800 hover:text-gray-500 rounded-lg focus:outline-none focus:text-gray-500 disabled:opacity-50 disabled:pointer-events-none dark:border-neutral-700 dark:text-neutral-200 dark:hover:text-neutral-500 dark:focus:text-neutral-500" aria-haspopup="dialog" aria-expanded="false" aria-controls="hs-application-sidebar" aria-label="Toggle navigation" data-hs-overlay="#hs-application-sidebar">
                <span class="sr-only">Toggle Navigation</span>
                <svg class="shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M15 3v18"/><path d="m8 9 3 3-3 3"/></svg>
                </button>
                <!-- End Navigation Toggle -->
        
                <!-- Breadcrumb -->
                <ol class="ms-3 flex items-center whitespace-nowrap">
                    <li class="flex items-center text-sm text-gray-800 dark:text-neutral-400">
                        Application Layout
                        <svg class="shrink-0 mx-3 overflow-visible size-2.5 text-gray-400 dark:text-neutral-500" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5 1L10.6869 7.16086C10.8637 7.35239 10.8637 7.64761 10.6869 7.83914L5 14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                        </svg>
                    </li>
                    <li class="text-sm font-semibold text-gray-800 truncate dark:text-neutral-400" aria-current="page">
                        Dashboard
                    </li>
                </ol>
                <!-- End Breadcrumb -->
            </div>
            </div>
            <!-- End Breadcrumb -->
        </div>
        
        <!-- Sidebar -->
        <div id="hs-application-sidebar" class="hs-overlay  [--auto-close:lg]
            hs-overlay-open:translate-x-0
            -translate-x-full transition-all duration-300 transform
            w-[260px] h-full
            hidden
            fixed inset-y-0 start-0 z-[60]
            bg-white border-e border-gray-200
            lg:block lg:translate-x-0 lg:end-auto lg:bottom-0
            dark:bg-neutral-800 dark:border-neutral-700" role="dialog" tabindex="-1" aria-label="Sidebar">
            <div class="relative flex flex-col h-full max-h-full">
                <div class="px-6 pt-4 flex items-center">
                    <!-- Logo -->
                    <router-link class="flex-none rounded-xl text-xl inline-block font-semibold focus:outline-none focus:opacity-80" :to="{name: 'Dashboard'}" aria-label="Xteract">
                        <img src="/components/images/Xteract.png" alt="" class="w-28 h-auto" width="116" height="32">
                    </router-link>
                    <!-- End Logo -->
            
                    <div class="hidden lg:block ms-2">
            
                    </div>
                </div>
            
                <!-- Sidebar menu -->
                <div class="h-full overflow-y-auto [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-track]:bg-gray-100 [&::-webkit-scrollbar-thumb]:bg-gray-300 dark:[&::-webkit-scrollbar-track]:bg-neutral-700 dark:[&::-webkit-scrollbar-thumb]:bg-neutral-500">
                    <nav class="hs-accordion-group p-3 w-full flex flex-col flex-wrap mt-4" data-hs-accordion-always-open>
                        <ul class="flex flex-col space-y-3">
                            <li>
                                <router-link :class="[['Dashboard','Interaction'].includes($route.name) ? 'bg-[#F3E1FF]':'']" class="flex items-center gap-x-3.5 py-2 px-2.5 text-sm text-gray-800 rounded-lg hover:bg-[#F3E1FF] focus:outline-none focus:bg-[#F3E1FF] dark:bg-neutral-700 dark:text-white" :to="{name: 'Dashboard'}">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                                        <path d="M0.790174 8.70601H1.58052V14.2384C1.58052 15.1101 2.28945 15.8191 3.1612 15.8191H12.6453C13.5171 15.8191 14.226 15.1101 14.226 14.2384V8.70601H15.0163C15.1726 8.70597 15.3254 8.6596 15.4553 8.57276C15.5853 8.48591 15.6865 8.36249 15.7464 8.21809C15.8062 8.0737 15.8218 7.91481 15.7913 7.76152C15.7608 7.60823 15.6856 7.46742 15.5751 7.35689L8.46202 0.243814C8.38869 0.170355 8.30159 0.112077 8.20571 0.0723144C8.10983 0.0325517 8.00705 0.012085 7.90325 0.012085C7.79945 0.012085 7.69667 0.0325517 7.60079 0.0723144C7.50491 0.112077 7.41782 0.170355 7.34448 0.243814L0.231402 7.35689C0.120905 7.46742 0.0456589 7.60823 0.0151773 7.76152C-0.0153042 7.91481 0.000346921 8.0737 0.0601521 8.21809C0.119957 8.36249 0.221231 8.48591 0.351171 8.57276C0.481111 8.6596 0.633883 8.70597 0.790174 8.70601ZM7.90325 1.92013L12.6453 6.66218V10.2867L12.6461 14.2384H3.1612V6.66218L7.90325 1.92013Z" fill="#CD89FF"/>
                                        <path d="M8 6L8.81027 8.18973L11 9L8.81027 9.81027L8 12L7.18973 9.81027L5 9L7.18973 8.18973L8 6Z" fill="#CD89FF"/>
                                    </svg>
                                    Overview
                                </router-link>
                            </li>
                
                            <li>
                                <router-link :to="{name: 'Audience'}" :class="[$route.name == 'Audience' ? 'bg-[#F3E1FF]':'']" class="w-full flex items-center gap-x-3.5 py-2 px-2.5 text-sm text-gray-800 rounded-lg hover:bg-[#F3E1FF] dark:hover:bg-neutral-700 dark:text-neutral-200 dark:hover:text-neutral-300">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="19" viewBox="0 0 20 19" fill="none" stroke="#CD89FF">
                                        <path d="M7.86242 18.05C7.86241 17.7697 7.91776 17.4921 8.02527 17.2331C8.13278 16.9742 8.29034 16.7391 8.48892 16.5412C8.68751 16.3433 8.9232 16.1866 9.18249 16.0799C9.44178 15.9733 9.71957 15.919 9.99992 15.9199C10.2799 15.919 10.5573 15.9734 10.8162 16.0801C11.0751 16.1868 11.3103 16.3436 11.5083 16.5416C11.7063 16.7396 11.8631 16.9748 11.9698 17.2337C12.0765 17.4926 12.131 17.77 12.13 18.05" stroke="#CD89FF" stroke-width="1.1875" stroke-miterlimit="10"/>
                                        <path d="M8.57508 13.07C8.57508 13.448 8.72522 13.8104 8.99246 14.0776C9.2597 14.3449 9.62215 14.495 10.0001 14.495C10.378 14.495 10.7405 14.3449 11.0077 14.0776C11.275 13.8104 11.4251 13.448 11.4251 13.07C11.4251 12.6921 11.275 12.3296 11.0077 12.0624C10.7405 11.7952 10.378 11.645 10.0001 11.645C9.62215 11.645 9.2597 11.7952 8.99246 12.0624C8.72522 12.3296 8.57508 12.6921 8.57508 13.07Z" stroke="#CD89FF" stroke-width="1.1875" stroke-miterlimit="10"/>
                                        <path d="M13.5549 18.05C13.5549 17.7697 13.6102 17.4921 13.7178 17.2331C13.8253 16.9742 13.9828 16.7391 14.1814 16.5412C14.38 16.3433 14.6157 16.1866 14.875 16.0799C15.1343 15.9733 15.4121 15.919 15.6924 15.9199C16.2573 15.9199 16.7991 16.1444 17.1986 16.5438C17.5981 16.9433 17.8225 17.4851 17.8225 18.05" stroke="#CD89FF" stroke-width="1.1875" stroke-miterlimit="10"/>
                                        <path d="M14.2676 13.07C14.2676 13.448 14.4177 13.8104 14.685 14.0776C14.9522 14.3449 15.3146 14.495 15.6926 14.495C16.0705 14.495 16.433 14.3449 16.7002 14.0776C16.9674 13.8104 17.1176 13.448 17.1176 13.07C17.1176 12.6921 16.9674 12.3296 16.7002 12.0624C16.433 11.7952 16.0705 11.645 15.6926 11.645C15.3146 11.645 14.9522 11.7952 14.685 12.0624C14.4177 12.3296 14.2676 12.6921 14.2676 13.07Z" stroke="#CD89FF" stroke-width="1.1875" stroke-miterlimit="10"/>
                                        <path d="M2.17751 18.05C2.17751 17.4851 2.40193 16.9433 2.8014 16.5438C3.20087 16.1444 3.74266 15.9199 4.30759 15.9199C4.58794 15.919 4.86573 15.9733 5.12502 16.0799C5.38431 16.1866 5.62 16.3433 5.81858 16.5412C6.01717 16.7391 6.17473 16.9742 6.28224 17.2331C6.38975 17.4921 6.44509 17.7697 6.44509 18.05" stroke="#CD89FF" stroke-width="1.1875" stroke-miterlimit="10"/>
                                        <path d="M2.88259 13.07C2.88259 13.448 3.03272 13.8104 3.29996 14.0776C3.5672 14.3449 3.92966 14.495 4.30759 14.495C4.68552 14.495 5.04798 14.3449 5.31522 14.0776C5.58246 13.8104 5.73259 13.448 5.73259 13.07C5.73259 12.6921 5.58246 12.3296 5.31522 12.0624C5.04798 11.7952 4.68552 11.645 4.30759 11.645C3.92966 11.645 3.5672 11.7952 3.29996 12.0624C3.03272 12.3296 2.88259 12.6921 2.88259 13.07Z" stroke="#CD89FF" stroke-width="1.1875" stroke-miterlimit="10"/>
                                        <path d="M1.46484 1.69226H18.5352" stroke="#CD89FF" stroke-width="1.1875" stroke-miterlimit="10"/>
                                        <path d="M2.88976 10.2274V1.69226H17.1101V10.2274" stroke="#CD89FF" stroke-width="1.1875" stroke-miterlimit="10"/>
                                        <path d="M7.15734 8.08977L9.28742 5.95969L10.7124 7.38469L12.8425 5.24719" stroke="#CD89FF" stroke-width="1.1875" stroke-miterlimit="10"/>
                                    </svg>
                                    Audience
                                </router-link>
                            </li>

                            <li>
                                <router-link :to="{name: 'Template'}" :class="[$route.name == 'Template' ? 'bg-[#F3E1FF]':'']" class="w-full flex items-center gap-x-3.5 py-2 px-2.5 text-sm text-gray-800 rounded-lg hover:bg-[#F3E1FF] dark:hover:bg-neutral-900 dark:text-neutral-200 dark:hover:text-neutral-300" >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
                                        <g clip-path="url(#clip0_211_888)">
                                        <path d="M0.741028 8.65641C1.22652 8.56865 1.72661 8.52283 2.23739 8.52283C4.26807 8.52283 6.12958 9.24708 7.5777 10.4514" stroke="#CD89FF" stroke-width="1.28571" stroke-linecap="round" stroke-linejoin="round"/>
                                        <path d="M6.52674 13.6657H2.02674C1.68575 13.6657 1.35872 13.5302 1.1176 13.2891C0.876487 13.0481 0.741028 12.721 0.741028 12.38V2.09431C0.741028 1.75332 0.876487 1.42629 1.1176 1.18517C1.35872 0.944053 1.68575 0.808594 2.02674 0.808594H12.3125C12.6534 0.808594 12.9804 0.944053 13.2216 1.18517C13.4627 1.42629 13.5982 1.75332 13.5982 2.09431V6.59431" stroke="#CD89FF" stroke-width="1.28571" stroke-linecap="round" stroke-linejoin="round"/>
                                        <path d="M8.13388 7.23711C9.02149 7.23711 9.74102 6.51756 9.74102 5.62997C9.74102 4.74236 9.02149 4.02283 8.13388 4.02283C7.24629 4.02283 6.52674 4.74236 6.52674 5.62997C6.52674 6.51756 7.24629 7.23711 8.13388 7.23711Z" stroke="#CD89FF" stroke-width="1.28571" stroke-linecap="round" stroke-linejoin="round"/>
                                        <path d="M9.43656 13.5809C8.98537 13.5023 8.98537 12.8546 9.43656 12.7761C11.0712 12.4918 12.3713 11.2467 12.7261 9.62596L12.7533 9.50172C12.8509 9.05579 13.4859 9.05302 13.5873 9.49807L13.6203 9.64285C13.9883 11.256 15.2887 12.4905 16.9188 12.7741C17.3723 12.853 17.3723 13.504 16.9188 13.583C15.2887 13.8665 13.9883 15.101 13.6203 16.7142L13.5873 16.859C13.4859 17.3039 12.8509 17.3012 12.7533 16.8552L12.7261 16.731C12.3713 15.1103 11.0712 13.8652 9.43656 13.5809Z" stroke="#CD89FF" stroke-width="1.28571" stroke-linecap="round" stroke-linejoin="round"/>
                                        </g>
                                        <defs>
                                        <clipPath id="clip0_211_888">
                                        <rect width="18" height="18" fill="white"/>
                                        </clipPath>
                                        </defs>
                                    </svg>
                                    Templates
                                </router-link>
                            </li>

                            <li>
                                <router-link :to="{name: 'Widget'}" :class="[$route.name == 'Widget' ? 'bg-[#F3E1FF]':'']" class="flex items-center gap-x-3.5 py-2 px-2.5 text-sm text-gray-800 rounded-lg hover:bg-[#F3E1FF] focus:outline-none focus:bg-[#F3E1FF] dark:bg-neutral-700 dark:text-white">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 17 17" fill="none">
                                    <path d="M12.0259 2.49146L14.5173 4.98291L12.0259 7.47437L9.53444 4.98291L12.0259 2.49146ZM5.28224 2.91403V6.43553H1.76075V2.91403H5.28224ZM14.086 11.7178V15.2393H10.5645V11.7178H14.086ZM5.28224 11.7178V15.2393H1.76075V11.7178H5.28224ZM12.0259 0L7.04298 4.97411L12.0259 9.95702L17.0088 4.97411L12.0259 0ZM7.04298 1.15329H0V8.19627H7.04298V1.15329ZM15.8467 9.95702H8.80373V17H15.8467V9.95702ZM7.04298 9.95702H0V17H7.04298V9.95702Z" fill="#CD89FF"/>
                                    </svg>
                                    Widgets
                                </router-link>
                            </li>

                            <li>
                                <router-link :to="{name: 'Conversation'}" :class="[$route.name == 'Conversation' ? 'bg-[#F3E1FF]':'']" class="flex items-center gap-x-3.5 py-2 px-2.5 text-sm text-gray-800 rounded-lg hover:bg-[#F3E1FF] focus:outline-none focus:bg-[#F3E1FF] dark:bg-neutral-700 dark:text-white">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
                                    <path d="M15.3312 0.509277H1.70347C0.76656 0.509277 0 1.27584 0 2.21274V17.5439L3.40693 14.137H15.3312C16.2681 14.137 17.0347 13.3705 17.0347 12.4335V2.21274C17.0347 1.27584 16.2681 0.509277 15.3312 0.509277ZM15.3312 12.4335H2.69999L1.70347 13.4301V2.21274H15.3312V12.4335Z" fill="#CD89FF"/>
                                    <path d="M8.51733 11.5818L9.85456 8.66034L12.776 7.32312L9.85456 5.9859L8.51733 3.06445L7.18011 5.9859L4.25867 7.32312L7.18011 8.66034L8.51733 11.5818Z" fill="#CD89FF"/>
                                    </svg>
                                    Conversation
                                </router-link>
                            </li>

                            <li>
                                <router-link :to="{name: 'MyAssets'}" :class="[$route.name == 'MyAssets' ? 'bg-[#F3E1FF]':'']" class="flex items-center gap-x-3.5 py-2 px-2.5 text-sm text-gray-800 rounded-lg hover:bg-[#F3E1FF] focus:outline-none focus:bg-[#F3E1FF] dark:bg-neutral-700 dark:text-white">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" width="18" height="18">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="m20.25 7.5-.625 10.632a2.25 2.25 0 0 1-2.247 2.118H6.622a2.25 2.25 0 0 1-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125Z" stroke="#CD89FF" />
                                    </svg>
                                    My Assets
                                </router-link>
                            </li>

                            <li>
                                <router-link :to="{name: 'Integration'}" :class="[$route.name == 'Integration' ? 'bg-[#F3E1FF]':'']" class="flex items-center gap-x-3.5 py-2 px-2.5 text-sm text-gray-800 rounded-lg hover:bg-[#F3E1FF] focus:outline-none focus:bg-[#F3E1FF] dark:bg-neutral-700 dark:text-white">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" width="18" height="18">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M6.429 9.75 2.25 12l4.179 2.25m0-4.5 5.571 3 5.571-3m-11.142 0L2.25 7.5 12 2.25l9.75 5.25-4.179 2.25m0 0L21.75 12l-4.179 2.25m0 0 4.179 2.25L12 21.75 2.25 16.5l4.179-2.25m11.142 0-5.571 3-5.571-3" stroke="#CD89FF" />
                                    </svg>
                                    Integrations
                                </router-link>
                            </li>

                            <li class="hs-accordion" id="account-accordion" v-if="permissions.includes('Bonus')">
                                <button type="button" class="hs-accordion-toggle w-full text-start flex items-center gap-x-3.5 py-2 px-2.5 text-sm text-gray-800 rounded-lg hover:bg-[#F3E1FF] focus:outline-none focus:bg-[#F3E1FF] dark:bg-neutral-800 dark:hover:bg-neutral-700 dark:text-neutral-200" aria-expanded="true" aria-controls="account-accordion-child">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-4 text-[#CD89FF]">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M21 11.25v8.25a1.5 1.5 0 0 1-1.5 1.5H5.25a1.5 1.5 0 0 1-1.5-1.5v-8.25M12 4.875A2.625 2.625 0 1 0 9.375 7.5H12m0-2.625V7.5m0-2.625A2.625 2.625 0 1 1 14.625 7.5H12m0 0V21m-8.625-9.75h18c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125h-18c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125Z" />
                                    </svg>
                                    
                                    Bonus
                                    <svg class="hs-accordion-active:block ms-auto hidden size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m18 15-6-6-6 6"/></svg>

                                    <svg class="hs-accordion-active:hidden ms-auto block size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                                </button>
                                <div id="account-accordion-child" class="hs-accordion-content w-full overflow-hidden transition-[height] duration-300 hidden" role="region" aria-labelledby="account-accordion">
                                    <ul class="ps-8 pt-1 space-y-1">
                                        <li v-if="permissions.includes('DFY Website Engagement Agency Setup')">
                                            <router-link :to="{name: 'DFYWebsiteAgency'}" :class="[$route.name == 'DFYWebsiteAgency' ? 'bg-[#F3E1FF]':'']" class="flex items-center gap-x-3.5 py-2 px-2.5 text-sm text-gray-800 rounded-lg hover:bg-[#F3E1FF] focus:outline-none focus:bg-[#F3E1FF] dark:bg-neutral-800 dark:text-neutral-200" href="#">
                                                DFY Website Agency
                                            </router-link>
                                        </li>
                                        <li v-if="permissions.includes('Unlimited Traffic')">
                                            <router-link :to="{name: 'UnlimitedTraffic'}" :class="[$route.name == 'UnlimitedTraffic' ? 'bg-[#F3E1FF]':'']" class="flex items-center gap-x-3.5 py-2 px-2.5 text-sm text-gray-800 rounded-lg hover:bg-[#F3E1FF] focus:outline-none focus:bg-[#F3E1FF] dark:bg-neutral-800 dark:text-neutral-200" href="#">
                                                Unlimited Traffic
                                            </router-link>
                                        </li>
                                        <li v-if="permissions.includes('Affiliate Marketing Course')">
                                            <router-link :to="{name: 'AffiliateMarketCourse'}" :class="[$route.name == 'AffiliateMarketCourse' ? 'bg-[#F3E1FF]':'']" class="flex items-center gap-x-3.5 py-2 px-2.5 text-sm text-gray-800 rounded-lg hover:bg-[#F3E1FF] focus:outline-none focus:bg-[#F3E1FF] dark:bg-neutral-800 dark:text-neutral-200" href="#">
                                                Affiliate Marketing Course
                                            </router-link>
                                        </li>
                                    </ul>
                                </div>
                            </li>

                            <li v-if="permissions.includes('Reseller')">
                                <router-link :to="{name: 'Reseller'}" :class="[$route.name == 'Reseller' ? 'bg-[#F3E1FF]':'']" class="flex items-center gap-x-3.5 py-2 px-2.5 text-sm text-gray-800 rounded-lg hover:bg-[#F3E1FF] focus:outline-none focus:bg-[#F3E1FF] dark:bg-neutral-700 dark:text-white">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M2.1375 18.2529H3.92812L8.61562 20.9529C9.64583 21.5422 10.8132 21.8494 12 21.8436" stroke="#CD89FF" stroke-width="1.74545" stroke-miterlimit="10"/>
                                        <path d="M18.7219 19.0311L20.0719 18.2529H21.8625" stroke="#CD89FF" stroke-width="1.74545" stroke-miterlimit="10"/>
                                        <path d="M12 21.8437C13.1769 21.842 14.3333 21.5352 15.3562 20.9531L17.2312 19.8656L13.7625 14.6718L11.2781 15.2906C11.0354 15.3474 10.7868 15.3757 10.5375 15.375C10.0689 15.3746 9.60677 15.2655 9.1875 15.0562C8.95225 14.941 8.75388 14.7623 8.61474 14.5403C8.4756 14.3184 8.40122 14.0619 8.4 13.8C8.40221 13.525 8.48394 13.2565 8.63532 13.027C8.78669 12.7974 9.00126 12.6166 9.25312 12.5062L14.0156 10.4718C14.5557 10.2432 15.144 10.1518 15.728 10.2058C16.3119 10.2597 16.8735 10.4574 17.3625 10.7812L19.1719 12H21.8625" stroke="#CD89FF" stroke-width="1.74545" stroke-miterlimit="10"/>
                                        <path d="M2.1375 12H4.82812L6.62812 10.7812C7.11713 10.4574 7.67868 10.2597 8.26267 10.2058C8.84666 10.1518 9.43493 10.2432 9.975 10.4718L12 11.3437" stroke="#CD89FF" stroke-width="1.74545" stroke-miterlimit="10"/>
                                        <path d="M21.8625 10.1904V20.0529" stroke="#CD89FF" stroke-width="1.74545" stroke-miterlimit="10"/>
                                        <path d="M2.1375 10.1904V20.0529" stroke="#CD89FF" stroke-width="1.74545" stroke-miterlimit="10"/>
                                        <path d="M14.6906 3.0094H11.2125C11.08 3.00939 10.9488 3.03565 10.8264 3.08664C10.7041 3.13764 10.5931 3.21237 10.4998 3.30651C10.4066 3.40066 10.3329 3.51235 10.283 3.63514C10.2332 3.75793 10.2081 3.88938 10.2094 4.0219C10.2171 4.23939 10.2954 4.44846 10.4324 4.61757C10.5693 4.78668 10.7576 4.90666 10.9687 4.9594L13.0312 5.47502C13.2424 5.52777 13.4306 5.64774 13.5676 5.81685C13.7046 5.98596 13.7829 6.19504 13.7906 6.41252C13.8009 6.55087 13.7826 6.68986 13.737 6.82085C13.6913 6.95185 13.6192 7.07207 13.5251 7.17404C13.4311 7.27601 13.3171 7.35757 13.1902 7.41364C13.0633 7.46972 12.9262 7.49912 12.7875 7.50002H9.30937" stroke="#CD89FF" stroke-width="1.74545" stroke-miterlimit="10"/>
                                        <path d="M12 1.21875V3.00938" stroke="#CD89FF" stroke-width="1.74545" stroke-miterlimit="10"/>
                                        <path d="M12 7.5V9.29062" stroke="#CD89FF" stroke-width="1.74545" stroke-miterlimit="10"/>
                                    </svg>
                                    Reseller
                                </router-link>
                            </li>

                            <li v-if="authuser.roles && authuser.roles.length > 0 && authuser.roles[0].name == 'Admin'">
                                <router-link :to="{name: 'User'}" :class="[$route.name == 'User' ? 'bg-[#F3E1FF]':'']" class="flex items-center gap-x-3.5 py-2 px-2.5 text-sm text-gray-800 rounded-lg hover:bg-[#F3E1FF] focus:outline-none focus:bg-[#F3E1FF] dark:bg-neutral-700 dark:text-white">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" width="18" height="18">
                                        <path stroke-linecap="round" stroke-linejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" stroke="#CD89FF" />
                                    </svg>
                                    Users
                                </router-link>
                            </li>
                        </ul>
                    </nav>
                </div>
                <!-- End Sidebar menu -->
            </div>
        </div>
        <!-- End Sidebar -->
        
        <!-- Content -->
        <div class="w-full lg:ps-64 bg-[#F0F3F7]">
            <div class="p-4 sm:p-6 space-y-4 sm:space-y-6">
                <router-view></router-view>
            </div>
        </div>
        <!-- End Content -->
        <!-- ========== END MAIN CONTENT ========== -->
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
const permissions = ref(store.getUser.permissions)

const user = {
    name: authuser.value.name,
    email: authuser.value.email,
    imageUrl: `https://ui-avatars.com/api/?name=${authuser.value.name}&background=F3E1FF`,
}

const navigation = [
    { name: 'Overview', href: 'Dashboard', current: true, icon: '' },
    { name: 'Audience', href: 'Audience', current: false, icon: '' },
    // { name: 'Schedules', href: 'Schedule', current: false, icon: '' },
    { name: 'Templates', href: 'Template', current: false, icon: '' },
    { name: 'Widgets', href: 'Widget', current: false, icon: '' },
    { name: 'Conversations', href: 'Conversation', current: false, icon: '' },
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