import axios from "axios";

const api = axios.create({
    baseURL: `${import.meta.env.VITE_API_KEY}`
})

export const getMember = ()=>{
    return api.get("/api/member")
}

export const postMember = (values)=>{
    return api.post("/api/member", values)
}

export const updateMember = (valuesId, values)=>{
    return api.put(`/api/member/${valuesId}`, values)
}

export const deleteMember = (imageId)=>{
    return api.delete(`/api/member/${imageId}`)
}

export const deleteAllMembers = ()=>{
    return api.delete(`/api/member`)
}