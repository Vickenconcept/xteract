import { defineStore } from "pinia";
import axiosClient from "../axios";
import notify from "../includes/notify";

export const useNotificationStore = defineStore('notification', {
    state: () => ({
        notifications: {
            data: [],
            links: {},
            meta: {}
        },
        shortlist: {
            data: []
        },
        unseenNotification: 0
    }),
    getters: {
        getNotification(state){
            return state.notifications
        },
        getShortlistNotification(state){
            return state.shortlist
        },
        getUnseenNotification(state){
            return state.unseenNotification
        }
    },
    actions: {
        fetchUnseenNotification(callback){
            return axiosClient.get(`/notification/unseen`)
                .then(({data}) => {
                    this.unseenNotification = data
                    callback({status: 'success', data})
                })
                .catch(err => {
                    callback({status: 'failed'})
                    notify.notifyError(err)
                })
        },
        fetchNotification(callback){
            return axiosClient.get(`/notification`)
                .then(({data}) => {
                    this.notifications = data
                    callback({status: 'success', data})
                })
                .catch(err => {
                    callback({status: 'failed'})
                    notify.notifyError(err)
                })
        },
        fetchShortlistNotification(callback){
            return axiosClient.get(`/notification/shortlist`)
                .then(({data}) => {
                    this.shortlist = data
                    callback({status: 'success', data})
                })
                .catch(err => {
                    callback({status: 'failed'})
                    notify.notifyError(err)
                })
        },
        markAsSeen(callback){
            return axiosClient.put(`/notification/mark-seen`)
                .then(({data}) => {
                    callback({status: 'success'})
                })
                .catch(err => {
                    callback({status: 'failed'})
                    notify.notifyError(err)
                })
        },
        deleteNotification(id, callback){
            return axiosClient.delete(`/notification/${id}/delete`)
                .then(({data}) => {
                    callback({status: 'success'})
                })
                .catch(err => {
                    callback({status: 'failed'})
                    notify.notifyError(err)
                })
        },
        bulkDeleteNotification(payload, callback){
            return axiosClient.post(`/notification/bulk/delete`, payload)
                .then(({data}) => {
                    callback({status: 'success'})
                })
                .catch(err => {
                    callback({status: 'failed'})
                    notify.notifyError(err)
                })
        },
        paginate(url, callback){
            return axiosClient.get(url)
                .then(({data}) => {
                    this.notifications = data
                    callback({status: 'success', data})
                })
                .catch(err => {
                    callback({status: 'failed'})
                    notify.notifyError(err)
                })
        }
    }
})