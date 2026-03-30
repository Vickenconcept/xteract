import { defineStore } from "pinia";
import axiosClient from "../axios";
import notify from "../includes/notify";

export const useWidgetStore = defineStore("widget", {
    state: () => ({
        widgets: {
            data: [],
            links: {},
            meta: {}
        },
        widgetOptions: {
            data: []
        }
    }),
    getters: {
        getWidgets(state){
            return state.widgets
        },
        getWidgetOptions(state){
            return state.widgetOptions
        }
    },
    actions: {
        fetchWidgets(callback){
            return axiosClient.get(`/widget`)
                .then(({data}) => {
                    callback({status: 'success', data})
                    this.widgets = data
                })
                .catch(err => {
                    callback({status: 'failed'})
                    notify.notifyError(err)
                })
        },
        fetchWidgetOptions(callback){
            return axiosClient.get(`/widget?options=true`)
                .then(({data}) => {
                    callback({status: 'success', data})
                    this.widgetOptions = data
                })
                .catch(err => {
                    callback({status: 'failed'})
                    notify.notifyError(err)
                })
        },
        paginateWidgets(url){
            return axiosClient.get(url)
                .then(({data}) => {
                    this.widgets = data
                })
                .catch(err => {
                    notify.notifyError(err)
                })
        },
        storeWidget(payload, callback){
            return axiosClient.post(`/widget/store`, payload)
                .then(({data}) => {
                    callback({status: 'success'})
                    notify.notifySuccess(data.message)
                })
                .catch(err => {
                    callback({status: 'failed'})
                    notify.notifyError(err)
                })
        },
        updateWidget(payload, callback){
            return axiosClient.put(`/widget/${payload.id}/update`, payload)
                .then(({data}) => {
                    callback({status: 'success'})
                    notify.notifySuccess(data.message)
                })
                .catch(err => {
                    callback({status: 'failed'})
                    notify.notifyError(err)
                })
        },
        deleteWidget(id, callback){
            return axiosClient.delete(`/widget/${id}/delete`)
                .then(({data}) => {
                    callback({status: 'success', data})
                    notify.notifySuccess(data.message)
                })
                .catch(err => {
                    callback({status: 'failed'})
                    notify.notifyError(err)
                })
        }
    }
})