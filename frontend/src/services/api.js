import axios from 'axios';

const createApiInstance = (baseURL) => {
    const instance = axios.create({
        baseURL,
        headers: {
            'Content-Type': 'application/json',
        },
        timeout: 10000,
    });

    // Request interceptor
    instance.interceptors.request.use(
        (config) => {
            const token = localStorage.getItem('token');
            console.log('Token from localStorage:', token ? 'Present' : 'Missing');

            if (token) {
                config.headers.Authorization = `Bearer ${token}`;
                console.log('Authorization header set:', config.headers.Authorization.substring(0, 30) + '...');
            }
            return config;
        },
        (error) => {
            console.error('Request interceptor error:', error);
            return Promise.reject(error);
        }
    );

    // Response interceptor for debugging
    instance.interceptors.response.use(
        (response) => {
            console.log('Response success:', response.status, response.config.url);
            return response;
        },
        (error) => {
            console.error('API Error:', {
                url: error.config?.url,
                status: error.response?.status,
                statusText: error.response?.statusText,
                data: error.response?.data,
                headers: error.response?.headers
            });

            // Handle 401 specifically
            if (error.response?.status === 401) {
                console.log('401 Unauthorized - Token may be invalid or expired');
            }

            return Promise.reject(error);
        }
    );

    return instance;
};

const api = {
    post: (url, data, config) => {
        console.log('API POST called with URL:', url);
        // All requests should go to 8081
        return createApiInstance('http://localhost:8081/api').post(url, data, config);
    },
    get: (url, config) => {
        return createApiInstance('http://localhost:8081/api').get(url, config);
    },
    put: (url, data, config) => {
        return createApiInstance('http://localhost:8081/api').put(url, data, config);
    },
    delete: (url, config) => {
        return createApiInstance('http://localhost:8081/api').delete(url, config);
    }
};

export default api;
