import { defineStore } from "pinia";
import axiosClient from "../axios";
import notify from "../includes/notify";

export const useMyAssetStore = defineStore("myasset", {
    state: () => ({
        assetLibrary: {
            data: [],
            links: {},
            meta: {}
        },
        feedbackLibrary: {
            data: [],
            links: {},
            meta: {}
        },
        uploadProgress: 0
    }),
    getters: {
        getAssetLibrary(state){
            return state.assetLibrary
        },
        getFeedbackLibrary(state){
            return state.feedbackLibrary
        },
        getUpoadProgress(state){
            return state.uploadProgress
        }
    },
    actions: {
        fetchAssets(category, callback){
            return axiosClient.get(`/asset?category=${category}`)
                .then(({data}) => {
                    callback({status: 'success', data})
                    if(category === 'asset')
                        this.assetLibrary = data
                    else
                        this.feedbackLibrary = data
                })
                .catch(err => {
                    callback({status: 'failed'})
                    notify.notifyError(err)
                })
        },
        uploadFile(payload, callback) {
            return axiosClient.post('/asset/upload', payload, {
                    headers: {'Content-Type': 'multipart/form-data'},
                    onUploadProgress: e => {
                        this.uploadProgress = Math.round((e.loaded / e.total) * 100)
                    }
                })
                .then(({data}) => {
                    callback({status: 'success'})
                    notify.notifySuccess(data.message)
                })
                .catch(err => {
                    callback({status: 'failed'})
                    notify.notifyError(err)
                })
        },
        uploadRecordedFile(payload, callback){
            return axiosClient.post('/asset/upload-recorded', payload, {
                    headers: {'Content-Type': 'multipart/form-data'},
                    onUploadProgress: e => {
                        this.uploadProgress = Math.round((e.loaded / e.total) * 100)
                    }
                })
                .then(({data}) => {
                    callback({status: 'success', data})
                    notify.notifySuccess(data.message)
                })
                .catch(err => {
                    callback({status: 'failed'})
                    notify.notifyError(err)
                })
        },
        moveAsset(payload, callback){
            return axiosClient.put(`/asset/${payload.id}/move`, payload)
                .then(({data}) => {
                    callback({status: 'success', data})
                    notify.notifySuccess(data.message)
                })
                .catch(err => {
                    callback({status: 'failed'})
                    notify.notifyError(err)
                })
        },
        deleteAsset(id, callback){
            return axiosClient.delete(`/asset/${id}/delete`)
                .then(({data}) => {
                    callback({status: 'success', data})
                    notify.notifySuccess(data.message)
                })
                .catch(err => {
                    callback({status: 'failed'})
                    notify.notifyError(err)
                })
        },
        paginateAsset(url, category=null){
            return axiosClient.get(url)
                .then(({data}) => {
                    callback({status: 'success', data})
                    if(category === 'asset')
                        this.assetLibrary = data
                    else
                        this.feedbackLibrary = data
                })
                .catch(err => {
                    callback({status: 'failed'})
                    notify.notifyError(err)
                })
        }
    }
})