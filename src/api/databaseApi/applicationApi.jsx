import axios from "axios";

const api = axios.create({
    baseURL: `${import.meta.env.VITE_API_KEY}`
})

export const getAppl = ()=>{
    return api.get("/api/applications")
}

export const postAppl = (formData)=>{
    return api.post("/api/applications", formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
    })
}

export const getResumeAppl = (id)=>{
    return api.get(`/api/applications/${id}/resume`, {
        responseType: 'blob', // important for binary data
    })    
}

export const deleteAppl = (applicantId, values)=>{
    return api.delete(`/api/applications/${applicantId}`, values)
}

export const deleteAllAppl = ()=>{
    return api.delete("/api/applications")
}