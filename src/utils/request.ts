import { message } from 'antd'
import { AxiosResponse } from 'axios'
import axios from './axios'
interface Response<R> {
  msg: any
  code: number | string,
  data: R,
  message: string
}
const handleServerResponse = <R>(res: AxiosResponse<Response<R>>) => {
  switch (res.data.code) {
    case 0:
      return res.data.data
    case -99:
      // console.log(res)
      message.error(res.data.message)
      setTimeout(() => {
        window.location.href = '/login'
        localStorage.clear();
      }, 500);
      break
    case -1:
      message.error(res.data.message)
      return Promise.reject({ code: res.data.code, message: res.data.message })
    case -97:
      message.error(res.data.message)
      return Promise.reject({ code: res.data.code, message: res.data.message })
    case -98:
      message.error(res.data.message)
      return Promise.reject({ code: res.data.code, message: res.data.message })
    case '502':
      message.error('502-系统内部错误！')
      return Promise.reject({ code: res.data.code, message: res.data.message })
    default:
      return Promise.reject({ code: res.data.code, message: res.data.message })
  }
}

export const apiGet = async <T, R>(url: string, params?: T): Promise<R> => {
  try {
    let res = await axios.get<T, AxiosResponse<Response<R>>>(url, { params })
    return handleServerResponse<R>(res)
  } catch (error) {
    throw new Error(error)
  }
}

export const apiPost = async <T, R>(url: string, body: T): Promise<R> => {
  try {
    let res = await axios.post<T, AxiosResponse<Response<R>>>(url, body)
    return handleServerResponse<R>(res)
  } catch (error) {
    throw new Error(error)
  }
}

export const apiPut = async <T, R>(url: string, body: T): Promise<R> => {
  try {
    const res = await axios.put<T, AxiosResponse<Response<R>>>(url, body)
    return handleServerResponse<R>(res)
  } catch (error) {
    throw new Error(error)
  }
}
export const apiDelete = async <T, R>(url: string, body: T): Promise<R> => {
  try {
    const res = await axios.delete<T, AxiosResponse<Response<R>>>(url, body)
    return handleServerResponse<R>(res)
  } catch (error) {
    throw new Error(error)
  }
}

