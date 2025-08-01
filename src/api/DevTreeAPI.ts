import { isAxiosError } from "axios"
import api from "../config/axios"
import type { User, UserHandle } from "../types"

export async  function getUser() {
  
        try {
           const { data } = await api<User>('/user')
           return data
          } catch (error) {
            if (isAxiosError(error)&& error.response) {
             throw new Error(error.response.data.error)
            } 
          }
}

export async  function updateProfile(formdata:User) {
        try {
              const { data } = await api.patch<String>('/user', formdata)
              return data
          } catch (error) {
                if (isAxiosError(error)&& error.response) {
                throw new Error(error.response.data.error)
            } 
          }
}

export async  function uploadImage(file : File) {
  let formdata = new FormData()
  formdata.append('file', file)
 try {
      const {data} = await api.post('/user/image', formdata)
      return data
 } catch (error) {
       if (isAxiosError(error)&& error.response) {
             throw new Error(error.response.data.error)
        } 
 }
}

export async  function getUserByHandle(handle : string) {
        try {
              const url  = `/${handle}`
              const { data } = await api<UserHandle>(url)
              return data
          } catch (error) {
                if (isAxiosError(error)&& error.response) {
                throw new Error(error.response.data.error)
            } 
          }
}
export async  function searchByHandle(handle : string) {
        try {
             const { data } = await api.post<string>('/search',{handle})
             return data
          } catch (error) {
                if (isAxiosError(error)&& error.response) {
                throw new Error(error.response.data.error)
            } 
          }
}