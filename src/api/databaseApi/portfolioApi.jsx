import axios from "axios";

const api = axios.create({
    baseURL: `${import.meta.env.VITE_API_KEY}`
})

export const getProject = ()=>{
    return api.get("/api/portfolio")
}

export const getAdminProject = ()=>{
    return api.get("/api/portfolio/admin-portfolio")
}

export const getSingleProject = (id)=>{
    return api.get(`/api/portfolio/${id}`)
}

export const postProject = (values)=>{
    return api.post("/api/portfolio", values)
}

export const updateProject = (valuesId, values)=>{
    return api.put(`/api/portfolio/${valuesId}`, values)
}

export const deleteProject = (valuesId)=>{
    return api.delete(`/api/portfolio/${valuesId}`)
}

export const deleteAllProject = ()=>{
    return api.delete(`/api/portfolio`)
}