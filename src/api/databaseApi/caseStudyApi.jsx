import axios from "axios";

const api = axios.create({
    baseURL: `${import.meta.env.VITE_API_KEY}`
})

export const getCS = ()=>{
    return api.get("/api/caseStudy")
}

export const getAdminCS = ()=>{
    return api.get("/api/caseStudy/admin-case-studies")
}

export const getSingleCS = (id)=>{
    return api.get(`/api/caseStudy/${id}`)
}

export const postCS = (values)=>{
    return api.post("/api/caseStudy", values)
}

export const updateCS = (valuesId, values)=>{
    return api.put(`/api/caseStudy/${valuesId}`, values)
}

export const deleteCS = (valuesId)=>{
    return api.delete(`/api/caseStudy/${valuesId}`)
}

export const deleteAllCS = ()=>{
    return api.delete(`/api/caseStudy`)
}