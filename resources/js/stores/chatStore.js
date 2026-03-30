import { defineStore } from "pinia";
import axiosClient from "../axios";
import notify from "../includes/notify";

export const useChatStore = defineStore("chat", {
    state: () => ({
        contacts: {
            data: []
        },
        conversations: {
            data: []
        }
    }),
    getters: {
        getContacts(state) {
            return state.contacts
        },
        getConversations(state) {
            return state.conversations
        },
    },
    actions: {
        fetchContacts(response) {
            return axiosClient.get(`/chat/contacts`)
                .then(({data}) => {
                    response({status: 'success', data})
                    this.contacts = data
                })
                .catch(err => {
                    response({status: 'failed'})
                    notify.notifyError(err)
                })
        },
        createChannel(params, response) {
            return axiosClient.get(`/chat/create-channel/${params.recipientId}?wuid=${params.wuid}`)
                .then(({data}) => {
                    response({status: 'success', data})
                })
                .catch(err => {
                    response({status: 'failed'})
                    notify.notifyError(err)
                })
        },
        storeMessage(payload, response) {
            return axiosClient.post(`/chat/store`, payload)
                .then(({data}) => {
                    response({status: 'success'})
                })
                .catch(err => {
                    response({status: 'failed'})
                    notify.notifyError(err)
                })
        },
        chatHistory(recipientId, response) {
            return axiosClient.get(`/chat/history/${recipientId}`)
                .then(({data}) => {
                    response({status: 'success', data})
                    this.conversations = data
                })
                .catch(err => {
                    response({status: 'failed'})
                    notify.notifyError(err)
                })
        }
    }
})