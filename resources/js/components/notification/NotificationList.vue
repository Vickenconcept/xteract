<template>
    <div>
        <button v-if="checks.checkedDataToAdd.length" 
            @click="showDeleteConfirmModal = true" 
            type="button" 
            class="mb-3 py-2 px-3 rounded bg-red-400 text-white border-red-400 hover:bg-red-800 hover:border-red-800 active:bg-red-800 active:border-red-800 focus:outline-none focus:ring-0 focus:ring-red-300 ">
            <font-awesome-icon icon="fa-solid fa-trash-can"/> Delete
        </button>
        <div class="card shadow mb-3 w-full bg-white rounded py-3">
            <div class="card-body">
                <ul>
                    <li v-for="item in data" :key="item.id" class="px-3 py-2 border-b">
                        <div class="flex justify-between">
                            <div class="flex gap-2">
                                <input type="checkbox" 
                                @click="checkSingle($event, item.id)"
                                :checked="checks.checkedDataToAdd.includes(item.id) ? true : false"
                                class="w-4 h-4 text-indigo-600 bg-white border-gray-300 rounded focus:ring-indigo-600 focus:outline-none focus:ring-0" />
                                <div>
                                    <h5 class="mb-1 font-semibold capitalize">{{ item.type }}</h5>
                                    <p class="mb-0">{{ item.message }}</p>
                                </div>
                            </div>
                            <small class="flex gap-1">
                                <span>
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-3 mt-0.5">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                                    </svg>
                                </span>
                                {{ item.daysAgo }}
                            </small>
                        </div>
                    </li>
                </ul>
            </div>
        </div>
        <div class="flex justify-between" v-if="data.length">
            <!-- pagination -->
            <div class="pt-5">
                <nav class="flex items-center gap-x-1">
                    <div class="flex items-center gap-x-1">
                        <button type="button" v-for="(link, i) of meta.links" :key="i"
                        class="min-h-[36px] min-w-[36px] py-2 px-2.5 inline-flex justify-center items-center gap-x-1.5 rounded-md border focus:outline-none disabled:opacity-50 disabled:pointer-events-none"
                        aria-current="page"
                        :disabled="!link.url"
                        v-html="link.label"
                        :class="[ link.active ? 'text-white bg-[#ED7FB5] hover:bg-[#ED7FB5] focus:bg-[#ED7FB5]':'text-gray-800 border-gray-300 bg-white hover:bg-gray-300 focus:bg-gray-300']"
                        @click="paginate($event,link)">
                        </button>
                    </div>
                </nav>
            </div>
            <div class="pt-5">
                <h3>Total:  {{ meta.total }}</h3>
            </div>
        </div>

        <DeleteConfirm 
        :show="showDeleteConfirmModal"
        referer="notification"
        @updateShow="showDeleteConfirmModal = false" 
        @confirm="deleteNotification" />
    </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import DeleteConfirm from '../DeleteComfirm.vue';
import notify from '../../includes/notify';

const props = defineProps({
    data: Array,
    meta: Object
})
const emit = defineEmits(['deleteNotification','deleteBulkNotification','paginate'])

let checks = reactive({
    checkboxAllData: false,
    checkedDataToAdd: []
})
let showDeleteConfirmModal = ref(false)

const checkAll = (ev) => {
    if(ev.target.checked) {
        checks.checkedDataToAdd = [];
        for(let c of props.data) {
            checks.checkedDataToAdd.push(c.id);
        }
    }else {
        checks.checkedDataToAdd = [];
    }
}

const checkSingle = (ev, id) => {
    if(ev.target.checked) {
        checks.checkedDataToAdd.push(id);
        // tick header check if all inputs are checked 
        if(checks.checkedDataToAdd.length === props.data.length)
            checks.checkboxAllData = true
    }else {
        checks.checkboxAllData = false
        let index = checks.checkedDataToAdd.indexOf(id);
        if (index > -1)
            checks.checkedDataToAdd.splice(index, 1);
    }
}

const deleteNotification = () => {
    if(!checks.checkedDataToAdd.length){
        notify.notifyInfo('Select one or more notifications to delete')
        return;
    }
    emit('deleteBulkNotification', checks.checkedDataToAdd.toString())
    showDeleteConfirmModal.value = false
    setTimeout(() => {
        checks.checkedDataToAdd = []
    },1500)
}

const paginate = (ev, link) => {
    ev.preventDefault();
    if(!link.url || link.active)return;
    emit('paginate', link.url)
}
</script>

<style>

</style>