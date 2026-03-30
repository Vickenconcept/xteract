import { createRouter, createWebHistory } from 'vue-router'
import { useBaseStore } from '../stores'
import GuestLayout from '../components/layouts/GuestLayout.vue';
import AuthLayout from '../components/layouts/AuthLayout.vue'
import AuthLayout2 from '../components/layouts/AuthLayout2.vue';
import EditorLayout from '../components/layouts/EditorLayout.vue';
import Login from '../views/auth/Login.vue';
import Register from '../views/auth/Register.vue';
import RegisterBundle from '../views/auth/RegisterBundle.vue';
import ForgotPassword from '../views/auth/ForgotPassword.vue';
import ResetPassword from '../views/auth/ResetPassword.vue';
import Account from '../views/auth/Account.vue'
import Dashboard from '../views/Dashboard.vue'
import Integration from '../views/Integration.vue';
import MyAssets from '../views/MyAssets.vue';
import Widget from '../views/Widget.vue';
import Audience from '../views/Audience.vue';
import Interaction from '../views/Interaction.vue';
import Schedule from '../views/Schedule.vue';
import Template from '../views/Template.vue';
import Conversation from '../views/Conversation.vue';
import Editor from '../views/Editor.vue';
import FlowSummary from '../views/FlowSummary.vue'
import FlowEdit from '../views/FlowEdit.vue';
import Tutorial from '../views/Tutorial.vue';
import AppNotification from '../views/AppNotification.vue'
import User from '../views/admin/User.vue'
import Reseller from '../views/admin/Reseller.vue'
import AffiliateMarketCourse from '../views/bonus/AffiliateMarketCourse.vue'
import UnlimitedTraffic from '../views/bonus/UnlimitedTraffic.vue'
import DFYWebsiteAgency from '../views/bonus/DFYWebsiteAgency.vue'

const routes = [
    {
        path: '/',
        redirect: '/login',
        meta: {isGuest: true},
        component: GuestLayout,
        children: [
            {path: 'login', name: 'Login', component: Login},
            {path: 'register-access', name: 'Register', component: Register},
            {path: 'bundle-access', name: 'RegisterBundle', component: RegisterBundle},
            {path: 'forgot-password', name: 'ForgotPassword', component: ForgotPassword},
            {path: 'reset-password/:email', name: 'ResetPassword', component: ResetPassword},
        ]
    },
    {
        path: '/',
        redirect: '/overview',
        component: AuthLayout2,
        meta: {requiresAuth: true},
        children: [
            {path: 'overview', name: 'Dashboard', component: Dashboard},
            {path: 'account', name: 'Account', component: Account},
            {path: 'integrations', name: 'Integration', component: Integration},
            {path: 'myassets', name: 'MyAssets', component: MyAssets},
            {path: 'widgets', name: 'Widget', component: Widget},
            {path: 'audience', name: 'Audience', component: Audience},
            {path: 'schedules', name: 'Schedule', component: Schedule},
            {path: 'template', name: 'Template', component: Template},
            {path: 'conversations', name: 'Conversation', component: Conversation},
            {path: 'summary/:flowId', name: 'FlowSummary', component: FlowSummary},
            {path: 'interactions/:flowId', name: 'Interaction', component: Interaction},
            {path: 'tutorial', name: 'Tutorial', component: Tutorial},
            {path: 'notifications', name: 'AppNotification', component: AppNotification},
            {path: '/admin/users', name: 'User', component: User},
            {path: 'reseller', name: 'Reseller', component: Reseller},
            {path: '/bonus/affiliate-market-course', name: 'AffiliateMarketCourse', component: AffiliateMarketCourse},
            {path: '/bonus/unlimited-traffic', name: 'UnlimitedTraffic', component: UnlimitedTraffic},
            {path: '/bonus/dfy-website-agency', name: 'DFYWebsiteAgency', component: DFYWebsiteAgency}
        ]
    },
    
    {path: '/editor/:id', name: 'Editor', component: Editor, meta: {requiresAuth: true}},
    {path: '/editor/edit/:id', name: 'FlowEdit', component: FlowEdit, meta: {requiresAuth: true}},
];

const router = createRouter({
    history: createWebHistory(),
    routes
});

// handling user auth
router.beforeEach((to, from, next) => {
    const store = useBaseStore();
    if (to.meta.requiresAuth && !store.authUser.token) {
        next({name: 'Login'})
    } else if (store.authUser.token && to.meta.isGuest) {
        next({name: 'Dashboard'})
    }else {
        next();
    }
})

export default router;