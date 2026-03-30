import { defineStore } from "pinia";
import axiosClient from "../axios";
import notify from "../includes/notify";

export const useFlowStore = defineStore('flow', {
    state: () => ({
        flows: {
            data: [],
            links: {},
            meta: {}
        },
        summary: {
            views: 0,
            clicks: 0,
            audience: 0,
            conversion: 0
        },
        audience: {
            data: [],
            links: {},
            meta: {}
        },
        interaction: {
            data: [],
            links: {},
            meta: {}
        },
    }),
    getters: {
        getFlows(state){
            return state.flows
        },
        getFlowSummary(state){
            state.summary.conversion = state.summary.clicks > 0 || state.summary.views > 0 ? ((state.summary.clicks / state.summary.views) * 100).toFixed(2) : 0.00
            return state.summary
        },
        getAudience(state){
            return state.audience
        },
        getInteraction(state){
            return state.interaction
        }
    },
    actions: {
        fetchFlows(type = null, response){
            type = type ? '/flow?type=select' : '/flow'

            return axiosClient.get(type)
                .then(({data}) => {
                    response({status: 'success', data})
                    this.flows = data
                })
                .catch(err => {
                    response({status: 'failed'})
                    notify.notifyError(err)
                })
        },
        storeFlow(payload, response){
            return axiosClient.post(`/flow/store`, payload)
                .then(({data}) => {
                    response({status: 'success'})
                    notify.notifySuccess(data.message)
                })
                .catch(err => {
                    response({status: 'failed'})
                    notify.notifyError(err)
                })
        },
        paginateFlow(url){
            return axiosClient.get(url)
                .then(({data}) => {
                    response({status: 'success', data})
                    this.flows = data
                })
                .catch(err => {
                    response({status: 'failed'})
                    notify.notifyError(err)
                })
        },
        showFlow(id, response){
            return axiosClient.get(`/flow/${id}/show`)
                .then(({data}) => {
                    response({status: 'success', data})
                    this.summary = data.data
                    this.summary.audience = data.meta.audience
                })
                .catch(err => {
                    response({status: 'failed'})
                    notify.notifyError(err)
                })
        },
        updateFlow(payload, response){
            return axiosClient.put(`/flow/${payload.id}/update`, payload)
                .then(({data}) => {
                    response({status: 'success'})
                    notify.notifySuccess(data.message)
                })
                .catch(err => {
                    response({status: 'failed'})
                    notify.notifyError(err)
                })
        },
        duplicateFlow(id, response){
            return axiosClient.post(`/flow/${id}/duplicate`)
                .then(({data}) => {
                    response({status: 'success'})
                    notify.notifySuccess(data.message)
                })
                .catch(err => {
                    response({status: 'failed'})
                    notify.notifyError(err)
                })
        },
        deleteFlow(id, response){
            return axiosClient.delete(`/flow/${id}/delete`)
                .then(({data}) => {
                    response({status: 'success'})
                    notify.notifySuccess(data.message)
                })
                .catch(err => {
                    response({status: 'failed'})
                    notify.notifyError(err)
                })
        },
        fetchAudience(query, response){
            return axiosClient.get(`/audience`, {
                params: query
            })
                .then(({data}) => {
                    response({status: 'success', data})
                    this.audience = data
                })
                .catch(err => {
                    response({status: 'failed'})
                    notify.notifyError(err)
                })
        },
        deleteAudience(id, response){
            return axiosClient.delete(`/audience/${id}/delete`)
                .then(({data}) => {
                    response({status: 'success'})
                    notify.notifySuccess(data.message)
                })
                .catch(err => {
                    response({status: 'failed'})
                    notify.notifyError(err)
                })
        },
        exportAudience(response){
            return axiosClient.post(`/audience/export`)
                .then(({data}) => {
                    response({status: 'success', data})
                    // notify.notifySuccess(data.message)
                })
                .catch(err => {
                    response({status: 'failed'})
                    notify.notifyError(err)
                })
        },
        exportAudienceToEsp(payload, response){
            return axiosClient.post(`/audience/export-esp`, payload)
                .then(({data}) => {
                    notify.notifySuccess(data.message)
                    response({status: 'success', data})
                })
                .catch(err => {
                    response({status: 'failed'})
                    notify.notifyError(err)
                })
        },
        paginateAudience(url){
            return axiosClient.get(url)
                .then(({data}) => {
                    this.audience = data
                })
                .catch(err => {
                    notify.notifyError(err)
                })
        },
    }
})