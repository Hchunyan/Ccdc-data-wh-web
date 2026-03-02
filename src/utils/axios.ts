import axios from 'axios'
import { message } from 'antd'
import { BASE_URLS } from 'config/const'
import { log } from 'console'
// 创建 axios 实例
const request = axios.create({
  timeout: 30000 // 请求超时时间
})
// const BASE_URLS = {
//   development: 'http://192.168.0.105:9041',
//   production: 'https://your-production-url.com',
//   // 可以根据需要添加其他环境
// };

// 设置 Axios 的基础 URL
axios.defaults.baseURL = BASE_URLS[process.env.REACT_APP_ENV || 'development'];
console.log(axios.defaults.baseURL, process.env.REACT_APP_ENV, '1110 baseURL');

// 异常拦截处理器
const errorHandler = (error: any) => {
  if (error.response) {
    const { data } = error.response

    const token = localStorage.getItem('token')
    if (error.response.status === 403) {
      message.error(403 + data.error)
    }
    if (error.response.status === 401) {
      window.location.href = '/login.html'
    }
    if (error.response.status === 404) {
      message.error(404 + data.error)
    }
  }
  return Promise.reject(error)
}

// request interceptor
request.interceptors.request.use(config => {
  const token = localStorage.getItem('token')
  config.headers.token = token
  // 如果 token 存在
  // 让每个请求携带自定义 token 请根据实际情况自行修改
  // if (token) {
  //   config.headers.Authorization = 'Bearer ' + token
  // }
  return config
}, errorHandler)

// response interceptor
request.interceptors.response.use(response => response, errorHandler)
export default request
