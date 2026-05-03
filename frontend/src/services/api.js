import axios from 'axios';

const API = axios.create({
    baseURL: 'https://showroom-backend-v1iy.onrender.com/api',
});

API.interceptors.request.use((req) => {
    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) {
        req.headers.Authorization = `Bearer ${JSON.parse(userInfo).token}`;
    }
    return req;
});

export default API;
