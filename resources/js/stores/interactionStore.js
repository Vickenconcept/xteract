import { defineStore } from "pinia";
import axiosClient from "../axios";
import notify from "../includes/notify";

export const useInteractionStore = defineStore('interaction', {
    state: () => ({
        interaction: {
            data: [],
            links: {},
            meta: {}
        },
    }),
    getters: {
        getInteraction(state){
            return state.interaction
        }
    },
    actions: {
        fetchInteraction(flowId, response){
            return axiosClient.get(`/interaction/${flowId}`)
                .then(({data}) => {
                    response({status: 'success', data})
                    this.interaction = data
                })
                .catch(err => {
                    response({status: 'failed'})
                    notify.notifyError(err)
                })
        },
        deleteInteraction(id, response){
            return axiosClient.delete(`/interaction/${id}/delete`)
                .then(({data}) => {
                    response({status: 'success'})
                    notify.notifySuccess(data.message)
                })
                .catch(err => {
                    response({status: 'failed'})
                    notify.notifyError(err)
                })
        },
        exportInteraction(flowId, response){
            return axiosClient.post(`/interaction/export/${flowId}`)
                .then(({data}) => {
                    response({status: 'success', data})
                })
                .catch(err => {
                    response({status: 'failed'})
                    notify.notifyError(err)
                })
        },
        paginateInteraction(url){
            return axiosClient.get(url)
                .then(({data}) => {
                    this.interaction = data
                })
                .catch(err => {
                    notify.notifyError(err)
                })
        },
        replyInteraction(payload, response){
            return axiosClient.post(`/interaction/reply/${payload.id}`, payload)
                .then(({data}) => {
                    response({status: 'success'})
                    notify.notifySuccess(data.message)
                })
                .catch(err => {
                    response({status: 'failed'})
                    notify.notifyError(err)
                })
        },
    }
})