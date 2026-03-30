import { defineStore } from "pinia";
import axiosClient from "../axios";
import notify from "../includes/notify";

export const useAiStore = defineStore("ai",{
    state: () => ({
        aiActors: {
            items: [],
            nextPage: 0,
            prevPage: 0,
            currentPage: 0,
            total: 0
        },
        aiVideoLanguages: [],
        aiVideoScript: {
            data: {}
        },
    }),
    getters: {
        getAiActors(state){
            return state.aiActors
        },
        getAiLanguages(state){
            return state.aiVideoLanguages
        },
        getAiVideoScript(state){
            return state.aiVideoScript
        }
    },
    actions: {
        generateAiScript(payload, response){
            return axiosClient.post(`/ai/content`, payload)
                .then(({data}) => {
                    response('success', data)
                })
                .catch(err => {
                    response('failed', null)
                    notify.notifyError(err)
                })
        },
        fetchLastVideoScript(response){
            return axiosClient.get(`/ai/script`)
                .then(({data}) => {
                    this.aiVideoScript = data
                    response('success', data)
                })
                .catch(err => {
                    response('failed', null)
                    notify.notifyError(err)
                })
        },
        fetchAiVideoLanguages(response){
            return axiosClient.get(`/ai/languages`)
                .then(({data}) => {
                    this.aiVideoLanguages = data
                    response('success', data)
                })
                .catch(err => {
                    response('failed', null)
                    notify.notifyError(err)
                })
        },
        fetchAiActors(params, response){
            return axiosClient.get(`/ai/actors`, {
                params: params
            })
                .then(({data}) => {
                    this.aiActors = data
                    response('success', data)
                })
                .catch(err => {
                    response('failed', null)
                    notify.notifyError(err)
                })
        },
        generateAiVideo(payload, response){
            return axiosClient.post(`/ai/generate-video`, payload)
                .then(({data}) => {
                    response('success', data)
                })
                .catch(err => {
                    response('failed', err)
                    notify.notifyError(err)
                })
        },
        checkAiVideoStatus(videoId, response){
            return axiosClient.get(`/ai/video-status/${videoId}`)
                .then(({data}) => {
                    response('success', data)
                })
                .catch(err => {
                    response('failed', err)
                    notify.notifyError(err)
                })
        },
        checkVideoSaveStatus(videoId, response){
            return axiosClient.get(`/ai/save-status/${videoId}`)
                .then(({data}) => {
                    response('success', data)
                })
                .catch(err => {
                    response('failed', err)
                    notify.notifyError(err)
                })
        },
    },
})