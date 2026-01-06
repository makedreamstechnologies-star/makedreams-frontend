import axios from "axios";

const api = axios.create({
    baseURL: `${import.meta.env.VITE_API_KEY}`
})

export const getJob = ()=>{
    return api.get("/api/job")
}

export const postJob = (values)=>{
    return api.post("/api/job", values)
}

export const updateJob = (valuesId, values)=>{
    return api.put(`/api/job/${valuesId}`, values)
}

export const deleteJob = (jobId)=>{
    return api.delete(`/api/job/${jobId}`)
}

export const deleteAllJob = ()=>{
    return api.delete(`/api/job`)
}