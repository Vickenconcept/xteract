import { defineStore } from "pinia";
import axiosClient from "../axios";
import notify from "../includes/notify";

export const useBaseStore = defineStore("base", {
    state: () => ({
        authUser: {
            data: JSON.parse(localStorage.getItem('userInfo')),
            token: localStorage.getItem('TOKEN'),
            permissions: localStorage.getItem('can'),
        },
        timezones: [],
        dashboardCardStats: {
            flows: 0,
            widgets: 0,
            schedule: 0,
            audience: 0
        }
    }),
    getters: {
        getUser: (state) => {
            return state.authUser
        },
        getDashboardCardStats: (state) => {
            return state.dashboardCardStats
        }
    },
    actions: {
        login(payload, callback) {
            return axiosClient.post('/auth/login', payload)
                .then(({data}) => {
                    this.authUser.data = data.user
                    this.authUser.token = data.token
                    this.authUser.permissions = data.permissions
                    localStorage.setItem('userInfo', JSON.stringify(data.user));
                    localStorage.setItem('TOKEN', data.token);
                    localStorage.setItem('can', data.permissions);
                    callback(data)
                })
                .catch(err => {
                    notify.notifyError(err)
                    callback({status: 'failed'})
                })
        },
        register(payload, callback) {
            return axiosClient.post('/auth/register', payload)
                .then(({data}) => {
                    notify.notifySuccess(data.message)
                    callback({status: 'success', data})
                })
                .catch(err => {
                    notify.notifyError(err)
                    callback({status: 'failed'})
                })
        },
        updateProfile(user, callback) {
            return axiosClient.put(`/profile/update`, user)
                .then(({data}) => {
                    this.authUser.data = data.user
                    localStorage.setItem('userInfo', JSON.stringify(data.user));
                    notify.notifySuccess(data.message)
                    callback({status: 'success', data})
                })
                .catch(err => {
                    notify.notifyError(err)
                    callback({status: 'failed'})
                })
        },
        updatePassword(userPass, callback) {
            return axiosClient.put(`/password/update`, userPass)
                .then(({data}) => {
                    notify.notifySuccess(data.message)
                    callback({status: 'success', data})
                })
                .catch(err => {
                    notify.notifyError(err)
                    callback({status: 'failed'})
                })
        },
        logout(callback) {
            return axiosClient.post('/logout')
                .then(response => {
                    this.authUser.data = {};
                    this.authUser.token = null;
                    localStorage.clear();
                    callback({status: 'success', response});
                })
                .catch(err => {
                    notify.notifyError(err)
                    callback({status: 'failed'})
                })
        },
        forgotPassword(user, callback) {
            return axiosClient.post('/forgot-password', user)
                .then(({data}) => {
                    notify.notifySuccess(data.message)
                    callback({status: 'success', data})
                })
                .catch(err => {
                    notify.notifyError(err)
                    callback({status: 'failed'})
                })
        },
        resetPassword(user, callback) {
            return axiosClient.post('/reset-password', user)
                .then(({data}) => {
                    notify.notifySuccess(data.message)
                    callback({status: 'success', data})
                })
                .catch(err => {
                    notify.notifyError(err)
                    callback({status: 'failed'})
                })
        },
        fetchDashboardCardStats() {
            return axiosClient.get('/dashboard/card-stats')
                .then(({data}) => {
                    this.dashboardCardStats = data
                })
        },
    },
    
})