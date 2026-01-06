import axios from "axios";

const api = axios.create({
    baseURL: `${import.meta.env.VITE_API_KEY}`
})

export const getContact = ()=>{
    return api.get("/api/contact")
}

export const postContact = (values)=>{
    return api.post("/api/contact", values)
}

export const sendEmailOfMessage = (values)=>{
    return api.post("/api/contact/sentEmail", values)
}

export const deleteContact = (contactId, values)=>{
    return api.delete(`/api/contact/${contactId}`, values)
}

export const deleteAllContact = ()=>{
    return api.delete("/api/contact")
}