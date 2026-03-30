import axios from 'axios';

const axiosClient = axios.create({
    baseURL: `/api`
})

const token = localStorage.getItem('TOKEN')
axiosClient.interceptors.request.use(config => {
    config.headers.Authorization = `Bearer ${token}`
    return config;
})

export default axiosClient;