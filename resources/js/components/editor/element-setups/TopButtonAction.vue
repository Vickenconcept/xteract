<template>
    <div class="flex gap-2">
        <div>
            <el-tooltip
                class="box-item"
                effect="dark"
                content="Bring Forward"
                placement="left"
            >
            <button type="button" @click="backforthElement('forward')" class="flex w-full justify-center rounded-md bg-black px-2.5 py-2 text-sm font-semibold leading-6 text-white shadow-sm  focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
                <font-awesome-icon icon="fa-solid fa-rotate-right"/>
            </button>
            </el-tooltip>
        </div>
        <div>
            <el-tooltip
                class="box-item"
                effect="dark"
                content="Bring Backward"
                placement="left"
            >
            <button type="button" @click="backforthElement('backward')" class="flex w-full justify-center rounded-md bg-black px-2.5 py-2 text-sm font-semibold leading-6 text-white shadow-sm  focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
                <font-awesome-icon icon="fa-solid fa-rotate-left"/>
            </button>
            </el-tooltip>
        </div>
        <div>
            <el-tooltip
                class="box-item"
                effect="dark"
                content="Duplicate"
                placement="left"
            >
            <button type="button" @click="duplicateElement" class="flex w-full justify-center rounded-md bg-black px-2.5 py-2 text-sm font-semibold leading-6 text-white shadow-sm  focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
                <font-awesome-icon icon="fa-regular fa-clone"/>
            </button>
            </el-tooltip>
        </div>
        <div>
            <el-tooltip
                class="box-item"
                effect="dark"
                content="Delete"
                placement="left"
            >
                <button type="button" @click="deleteElement" class="flex w-full justify-center rounded-md bg-black px-2.5 py-2 text-sm font-semibold leading-6 text-white shadow-sm  focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
                    <font-awesome-icon icon="fa-solid fa-trash-can"/>
                </button>
            </el-tooltip>
        </div>
    </div>
</template>

<script setup>
const emit = defineEmits(['dispatchAction'])

const deleteElement = () => {
    emit('dispatchAction', {action: 'delete'})
}

const duplicateElement = () => {
    emit('dispatchAction', {action: 'duplicate'})
}

const backforthElement = (type) => {
    emit('dispatchAction', {action: 'backforth', type: type})
}
</script>

<style>

</style>