import { defineStore } from "pinia";
import axiosClient from "../axios";
import notify from "../includes/notify";

export const useUserStore = defineStore('user', {
    state: () => ({
        users: {
            data: [],
            meta: {},
            links: {}
        },
        roleSelect: {
            data: []
        }
    }),
    getters: {
        getUsers: (state) => {
            return state.users
        },
        getRoleSelect: (state) => {
            return state.roleSelect
        }
    },
    actions: {
        fetchUsers(response) {
            return axiosClient.get('/user')
                .then(({data}) => {
                    this.users = data
                    response({status: 'success', data})
                })
                .catch(err => {
                    notify.notifyError(err)
                    response({status: 'failed'})
                })
        },
        fetchResellerUsers(response) {
            return axiosClient.get('/user/reseller')
                .then(({data}) => {
                    this.users = data
                    response({status: 'success', data})
                })
                .catch(err => {
                    notify.notifyError(err)
                    response({status: 'failed'})
                })
        },
        searchUsers(params, response) {
            return axiosClient.get(`/user`, {
                params: params
            })
                .then(({data}) => {
                    this.users = data
                    response({status: 'success', data})
                })
                .catch(err => {
                    notify.notifyError(err)
                    response({status: 'failed'})
                })
        },
        searchResellerUsers(params, response) {
            return axiosClient.get(`/user/reseller`, {
                params: params
            })
                .then(({data}) => {
                    this.users = data
                    response({status: 'success', data})
                })
                .catch(err => {
                    notify.notifyError(err)
                    response({status: 'failed'})
                })
        },
        storeUser(payload, response) {
            return axiosClient.post(`/user/store`, payload)
                .then(({data}) => {
                    notify.notifySuccess(data.message)
                    response({status: 'success'})
                })
                .catch(err => {
                    notify.notifyError(err)
                    response({status: 'failed'})
                })
        },
        updateUser(payload, response) {
            return axiosClient.put(`/user/update/${payload.id}`, payload)
                .then(({data}) => {
                    notify.notifySuccess(data.message)
                    response({status: 'success'})
                })
                .catch(err => {
                    notify.notifyError(err)
                    response({status: 'failed'})
                })
        },
        deleteUser(id, response) {
            return axiosClient.delete(`/user/delete/${id}`)
                .then(({data}) => {
                    notify.notifySuccess(data.message)
                    response({status: 'success'})
                })
                .catch(err => {
                    notify.notifyError(err)
                    response({status: 'failed'})
                })
        },
        fetchRoleSelect(response) {
            return axiosClient.get(`/user/role-select`)
                .then(({data}) => {
                    this.roleSelect = data
                    response({status: 'success'})
                })
                .catch(err => {
                    notify.notifyError(err)
                    response({status: 'failed'})
                })
        },
        fetchResellerRoleSelect(response) {
            return axiosClient.get(`/user/role-select/reseller`)
                .then(({data}) => {
                    this.roleSelect = data
                    response({status: 'success'})
                })
                .catch(err => {
                    notify.notifyError(err)
                    response({status: 'failed'})
                })
        },
        paginateUsers(url, response) {
            return axiosClient.get(url)
                .then(({data}) => {
                    this.users = data
                    response({status: 'success'})
                })
                .catch(err => {
                    notify.notifyError(err)
                    response({status: 'failed'})
                })
        }
    }
})