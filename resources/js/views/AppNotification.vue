<template>
    <div class="mt-4">
        <div class="p-5 bg-white border border-gray-200 rounded-lg shadow">
            <div class="mb-4 flex justify-between">
                <div class="text-xl font-semibold">Notifications</div>
            </div>
            <hr>
            <div class="mt-40" v-if="loader == 3">
                <div class="text-center">
                    <font-awesome-icon icon="fa-solid fa-bell" class="text-7xl"/>
                </div>
                <p class="text-center pt-4">You don't have any notifications yet.</p>
            </div>

            <div class="mt-10" v-else-if="loader == 2">
                <NotificationList 
                :data="notifications.data" 
                :meta="notifications.meta"
                @deleteNotification="deleteNotification"
                @deleteBulkNotification="deleteBulkNotification"
                @paginate="paginate"/>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted, computed, getCurrentInstance } from 'vue'
import { useNotificationStore } from '../stores/NotificationStore';
import NotificationList from '../components/notification/NotificationList.vue';

const internalInstance = getCurrentInstance();
const notificationStore = useNotificationStore()
const notifications = computed(() => notificationStore.getNotification)

let loader = ref(0)

const getNotifications = () => {
    internalInstance.appContext.config.globalProperties.$Progress.start()
    notificationStore.fetchNotification((res) => {
        if(res.status == 'success'){
            internalInstance.appContext.config.globalProperties.$Progress.finish()
            if(res.data.data.length)
                loader.value = 2
            else
                loader.value = 3
        }else { 
            internalInstance.appContext.config.globalProperties.$Progress.fail()
            loader.value = 3
        }
    })
}

const deleteNotification = (id) => {
    internalInstance.appContext.config.globalProperties.$Progress.start()
    notificationStore.deleteNotification(id, res => {
        if(res.status == 'success'){
            internalInstance.appContext.config.globalProperties.$Progress.finish()
            getNotifications()
        }else { 
            internalInstance.appContext.config.globalProperties.$Progress.fail()
            loader.value = 3
        }
    })
}

const deleteBulkNotification = (ids) => {
    internalInstance.appContext.config.globalProperties.$Progress.start()
    notificationStore.bulkDeleteNotification({
        ids: ids
    }, res => {
        if(res.status == 'success'){
            internalInstance.appContext.config.globalProperties.$Progress.finish()
            getNotifications()
        }else { 
            internalInstance.appContext.config.globalProperties.$Progress.fail()
            loader.value = 3
        }
    })
}

const paginate = url => {
    notificationStore.paginate(url, () => {})
}

onMounted(() => {
    getNotifications()
    notificationStore.markAsSeen(() => {
        notificationStore.fetchUnseenNotification(() => {})
    })
})
</script>

<style>

</style>