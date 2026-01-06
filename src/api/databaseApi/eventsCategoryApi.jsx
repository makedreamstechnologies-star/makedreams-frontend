import axios from "axios";

const api = axios.create({
    baseURL: `${import.meta.env.VITE_API_KEY}`
})

export const getEventCategory = ()=>{
    return api.get("/api/events-categories")
}

export const getSingleEveCategory = (id)=>{
    return api.get(`/api/events-categories/${id}`)
}

export const postEventCategory = (values)=>{
    return api.post("/api/events-categories", values)
}

export const updateEventCategory = (valuesId, values)=>{
    return api.put(`/api/events-categories/${valuesId}`, values)
}

export const deleteEventCategory = (cateId)=>{
    return api.delete(`/api/events-categories/${cateId}`)
}

export const deleteAllEventsCategories = ()=>{
    return api.delete(`/api/events-categories`)
}