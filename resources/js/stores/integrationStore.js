import { defineStore } from "pinia";
import axiosClient from "../axios";
import notify from "../includes/notify";

export const useIntegrationStore = defineStore("integration", {
    state: () => ({
        integrations: []
    }),
    getters: {
        getIntegrations(state){
            return state.integrations
        }
    },
    actions: {
        async fetchIntegrations(callback){
            return await axiosClient.get('/integration')
                .then(({data}) => {
                    this.integrations = data.data
                    callback({status: 'success'})
                })
                .catch(err => {
                    notify.notifyError(err)
                    callback({status: 'failed'})
                })
        },
        storeIntegration(payload, callback) {
            return axiosClient.post('/integration/store', payload)
                .then(({data}) => {
                    callback({status: 'success'})
                    notify.notifySuccess(data.message)
                })
                .catch(err => {
                    callback({status: 'failed'})
                    notify.notifyError(err)
                })
        },
        disconnectIntegration(id, callback){
            return axiosClient.post(`/integration/${id}/disconnect`)
                .then(({data}) => {
                    callback({status: 'success'})
                    notify.notifySuccess(data.message)
                })
                .catch(err => {
                    callback({status: 'failed'})
                    notify.notifyError(err)
                })
        }
    },
})