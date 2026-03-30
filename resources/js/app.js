import './bootstrap';

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import VueProgressBar from "@aacassandra/vue3-progressbar";
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import '../css/app.css'
// import '../css/editor.css'
import 'flowbite';
import 'preline';

import { library } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { 
    faXTwitter, faYoutube, faPaypal, faPatreon, faSoundcloud, faBlogger
} from '@fortawesome/free-brands-svg-icons'
import { 
    faImage, faCommentDots, faCircleQuestion, faThumbsUp, 
    faMessage, faStar, faFaceSmile, faEnvelope, faClone,
} from '@fortawesome/free-regular-svg-icons'
import { 
    faPlus, faUser, faBoxOpen, faLayerGroup, 
    faPlugCircleMinus, faArrowUpFromBracket, 
    faMusic, faEllipsisVertical, faCopy,
    faTrashCan, faRightLeft, faCode, faPenToSquare,
    faTableList, faClock, faUserGroup, faShapes,
    faPalette, faTrowelBricks, faHouse, faLeftLong,
    faFont, faImage as solidImage, faVideo, faSquare,
    faFaceSmileWink, faHeart, faBraille, faFireFlameCurved,
    faCrown, faHand, faPenRuler, faCropSimple, faPersonRunning,
    faWater, faCartShopping, faOutdent, faCubesStacked,
    faHelicopterSymbol, faStore, faMugHot, faGlobe, faShareNodes,
    faPhoneVolume, faFilm, faRotateRight, faRotateLeft, faXmark,
    faAlignJustify, faAlignRight, faAlignCenter, faAlignLeft,
    faMinus, faEye, faSave, faMagnifyingGlass, faCamera, faShare,
    faDisplay, faSliders, faArrowPointer, faFileCsv, 
    faCircleQuestion as solidCircleQuestion, faRightFromBracket,
    faChalkboardUser, faBell, faRobot, faLightbulb, faCircleExclamation,
    faArrowLeft, faArrowRight
} from '@fortawesome/free-solid-svg-icons'

library.add(
    faPlus, faUser, faBoxOpen, faLayerGroup, 
    faPlugCircleMinus, faArrowUpFromBracket, 
    faImage, faMusic, faEllipsisVertical, faCopy,
    faTrashCan, faRightLeft, faCode, faPenToSquare,
    faTableList, faClock, faUserGroup, faShapes,
    faPalette, faTrowelBricks, faHouse, faLeftLong,
    faFont, faImage, solidImage, faVideo, faSquare,
    faFaceSmileWink, faHeart, faBraille, faFireFlameCurved,
    faCrown, faHand, faPenRuler, faCropSimple, faPersonRunning,
    faWater, faCartShopping, faOutdent, faCubesStacked,
    faHelicopterSymbol, faXTwitter, faYoutube, faStore, faPaypal,
    faPatreon, faMugHot, faSoundcloud, faGlobe, faBlogger,
    faCommentDots, faCircleQuestion, faThumbsUp, faMessage, faStar,
    faFaceSmile, faShareNodes, faPhoneVolume, faEnvelope, faFilm,
    faClone, faRotateRight, faRotateLeft, faXmark, faAlignJustify, 
    faAlignRight, faAlignCenter, faAlignLeft, faMinus, faEye, faSave,
    faMagnifyingGlass, faCamera, faShare, faDisplay, faSliders, 
    faArrowPointer, faFileCsv, solidCircleQuestion, faRightFromBracket,
    faChalkboardUser, faBell, faRobot, faLightbulb, faCircleExclamation,
    faArrowLeft, faArrowRight
)

const pinia = createPinia()
const progressBarOptions = {
    color: "#ED7FB5",
    failedColor: "red",
    thickness: "3px",
    transition: {
        speed: "0.2s",
        opacity: "0.6s",
        termination: 300,
    },
    autoRevert: true,
    location: "top",
    inverse: false,
};

createApp(App)
    .use(pinia)
    .use(router)
    .use(ElementPlus)
    .use(VueProgressBar, progressBarOptions)
    .component('font-awesome-icon', FontAwesomeIcon)
    .mount('#app')