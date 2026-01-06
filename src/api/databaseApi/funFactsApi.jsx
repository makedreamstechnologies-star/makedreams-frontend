import axios from "axios";

const api = axios.create({
    baseURL: `${import.meta.env.VITE_API_KEY}`
})

export const getFunFacts = ()=>{
    return api.get("/api/fun-facts")
}

export const getSingleFunFact = (id)=>{
    return api.get(`/api/fun-facts/${id}`)
}

export const postFunFact = (values)=>{
    return api.post("/api/fun-facts", values)
}

export const updateFunFact = (valuesId, values)=>{
    return api.put(`/api/fun-facts/${valuesId}`, values)
}

export const deleteFunFact = (id)=>{
    return api.delete(`/api/fun-facts/${id}`)
}

export const deleteAllFunFacts = ()=>{
    return api.delete(`/api/fun-facts`)
}