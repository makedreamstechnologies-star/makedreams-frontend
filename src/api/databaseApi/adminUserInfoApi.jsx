import axios from "axios";

const api = axios.create({
    baseURL: `${import.meta.env.VITE_API_KEY}`
})

export const getAdminUsers = ()=>{
    return api.get("/api/admin")
}

export const registerAdmin = (values)=>{
    return api.post("/api/admin/register", values)
}

export const loginAdmin = (values)=>{
    return api.post("/api/admin/login", values, { withCredentials: true })
}

export const getAdminUser = ()=>{
    return api.get("/api/admin/adminUser", { withCredentials: true })
}

export const postAdminLogout = ()=>{
    return api.post("/api/admin/logout", {}, { withCredentials: true })
}

export const verifyAdminUser = (values)=>{
    return api.post("/api/admin/forgot-password", values)
}

export const resetAdminPass = (token, values)=>{
    return api.patch(`/api/admin/reset-password/${token}`, values)
}

// export const deleteAdminUser = (adminUserId, values)=>{
//     return api.delete(`/api/admin/register/${adminUserId}`, values)
// }

// export const deleteAllAdminUser = ()=>{
//     return api.delete("/api/admin/register")
// }