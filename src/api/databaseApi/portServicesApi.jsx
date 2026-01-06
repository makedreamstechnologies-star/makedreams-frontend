import axios from "axios";

const api = axios.create({
    baseURL: `${import.meta.env.VITE_API_KEY}`
})

export const getPortService = ()=>{
    return api.get("/api/portfolio-services")
}

export const getSinglePortService = (id)=>{
    return api.get(`/api/portfolio-services/${id}`)
}

export const postPortService = (values)=>{
    return api.post("/api/portfolio-services", values)
}

export const updatePortService = (valuesId, values)=>{
    return api.put(`/api/portfolio-services/${valuesId}`, values)
}

export const deletePortService = (cateId)=>{
    return api.delete(`/api/portfolio-services/${cateId}`)
}

export const deleteAllPortServices = ()=>{
    return api.delete(`/api/portfolio-services`)
}