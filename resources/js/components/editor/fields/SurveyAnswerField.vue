<template>
    <div>
        <div class="flex gap-2 block mb-3 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
            <label for="survey-answer-0" class="block w-full text-sm font-medium leading-6 text-gray-900 pt-3">Answer 1</label>
            <input type="text" history_type="0" history_data="answer" class="editor_menu_input_short survey_answer_1 mt-2 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:text-sm sm:leading-6"/>
        </div>
        <div class="flex gap-2 block mb-3 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
            <label for="survey-answer-1" class="block w-full text-sm font-medium leading-6 text-gray-900 pt-3">Answer 2</label>
            <input type="text" history_type="1" history_data="answer" class="editor_menu_input_short survey_answer_2 mt-2 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:text-sm sm:leading-6"/>
        </div>
        <div class="flex gap-2 block mb-3 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
            <label for="survey-answer-2" class="block w-full text-sm font-medium leading-6 text-gray-900 pt-3">Answer 3</label>
            <input type="text" history_type="2" history_data="answer" class="editor_menu_input_short survey_answer_3 mt-2 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:text-sm sm:leading-6"/>
        </div>
        <div class="flex gap-2 block mb-3 px-2.5 py-2 bg-white border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
            <label for="survey-answer-3" class="block w-full text-sm font-medium leading-6 text-gray-900 pt-3">Answer 4</label>
            <input type="text" history_type="3" history_data="answer" class="editor_menu_input_short survey_answer_4 mt-2 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:text-sm sm:leading-6"/>
        </div>
    </div>
</template>

<script setup>
import { ref, watch } from 'vue';

const emit = defineEmits(['updateSurveyAnswer'])

let model = ref({
    answer_0: '',
    answer_1: '',
    answer_2: '',
    answer_3: '',
})

// watch(model, (newVal, oldVal) => {
//     emit('updateSurveyAnswer', newVal)
// },{deep: true})
</script>

<style>

</style>