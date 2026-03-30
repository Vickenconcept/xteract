import { defineStore } from "pinia";
import axiosClient from "../axios";
import notify from "../includes/notify";

export const useEditorStore = defineStore('editor', {
    state: () => ({
        textualAssets: [],
        shapeAssets: [],
        emojiAssets: [],
        blobAssets: [],
        iconAssets: [],
        stickerAssets: [],
        gestureAssets: [],
        illustrationAssets: [],
        frameAssets: [],
        logoAssets: [],
        patternAssets: [],
        peopleAssets: [],
        productAssets: [],
        scribbleAssets: [],
        animojiAssets: [],
        flowTemplates: [],
        template: '',
        cardPost: {
            data: {}
        }
    }),
    getters: {
        getFlowTemplates(state){
            return state.flowTemplates
        },
        getTemplates(state){
            return state.template
        },
        getTextualAssets(state){
            return state.textualAssets
        },
        getShapeAssets(state){
            return state.shapeAssets
        },
        getEmojiAssets(state){
            return state.emojiAssets
        },
        getBlobAssets(state){
            return state.blobAssets
        },
        getIconAssets(state){
            return state.iconAssets
        },
        getStickerAssets(state){
            return state.stickerAssets
        },
        getGestureAssets(state){
            return state.gestureAssets
        },
        getIllustrationAssets(state){
            return state.illustrationAssets
        },
        getFrameAssets(state){
            return state.frameAssets
        },
        getLogoAssets(state){
            return state.logoAssets
        },
        getPatternAssets(state){
            return state.patternAssets
        },
        getPeopleAssets(state){
            return state.peopleAssets
        },
        getProductAssets(state){
            return state.productAssets
        },
        getScribbleAssets(state){
            return state.scribbleAssets
        },
        getAnimojiAssets(state){
            return state.animojiAssets
        },
        getCardPosts(state){
            return state.cardPost
        }
    },
    actions: {
        fetchFlowTemplates(category, callback){
            return axiosClient.get(`/editor/template-assets?category=${category}`)
                .then(({data}) => {
                    callback({status: 'success'})
                    this.flowTemplates = data.data
                })
                .catch(err => {
                    callback({status: 'failed'})
                    notify.notifyError(err)
                })
        },
        fetchTemplate(templateId, callback){
            return axiosClient.get(`/editor/template/${templateId}`)
                .then(({data}) => {
                    callback({status: 'success', data})
                    this.template = data.template
                })
                .catch(err => {
                    callback({status: 'failed'})
                    notify.notifyError(err)
                })
        },
        fetchElementAssets(elementType, callback){
            return axiosClient.get(`/editor/element-assets?type=${elementType}`)
                .then(({data}) => {
                    callback({status: 'success'})
                    this.setAssetParser(elementType, data)
                })
                .catch(err => {
                    callback({status: 'failed'})
                    notify.notifyError(err)
                })
        },
        fetchCardPost(payload, callback){
            return axiosClient.post(`/editor/card-post`, payload)
                .then(({data}) => {
                    callback({status: 'success', data})
                    this.cardPost = data
                })
                .catch(err => {
                    callback({status: 'failed'})
                    notify.notifyError(err)
                })
        },
        setAssetParser(elementType, data){
            switch(elementType){
                case 'textuals':
                    this.textualAssets = data.data
                    break;
                case 'shapes':
                    this.shapeAssets = data.data
                    break;
                case 'emojis':
                    this.emojiAssets = data.data
                    break;
                case 'blob':
                    this.blobAssets = data.data
                    break;
                case 'icons':
                    this.iconAssets = data.data
                    break;
                case 'stickers':
                    this.stickerAssets = data.data
                    break;
                case 'gestures':
                    this.gestureAssets = data.data
                    break;
                case 'illustrations':
                    this.illustrationAssets = data.data
                    break;
                case 'frames':
                    this.frameAssets = data.data
                    break;
                case 'logos':
                    this.logoAssets = data.data
                    break;
                case 'patterns':
                    this.patternAssets = data.data
                    break;
                case 'people':
                    this.peopleAssets = data.data
                    break;
                case 'products':
                    this.productAssets = data.data
                    break;
                case 'scribbles':
                    this.scribbleAssets = data.data
                    break;
                case 'animojis':
                    this.animojiAssets = data.data
                    break;
            }
        }
    }
})