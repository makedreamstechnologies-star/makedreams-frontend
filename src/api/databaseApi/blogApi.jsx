import axios from "axios";

const api = axios.create({
    baseURL: `${import.meta.env.VITE_API_KEY}`
})

export const getBlog = ()=>{
    return api.get("/api/blog")
}

export const getAdminBlog = ()=>{
    return api.get("/api/blog/admin-blog")
}

export const getSingleBlog = (id)=>{
    return api.get(`/api/blog/${id}`)
}

export const postBlog = (values)=>{
    return api.post("/api/blog", values)
}

export const updateBlog = (valuesId, values)=>{
    return api.put(`/api/blog/${valuesId}`, values)
}

export const updateBlogStatus = (valuesId, values)=>{
    return api.patch(`/api/blog/${valuesId}`, values)
}

export const deleteBlog = (blogId)=>{
    return api.delete(`/api/blog/${blogId}`)
}

export const deleteAllBlog = ()=>{
    return api.delete(`/api/blog`)
}

// Comment API
export const getAdminComBlog = ()=>{
    return api.get(`/api/blog/admin-blog-comm`)
}

export const getComBlog = (blogId)=>{
    return api.get(`/api/blog/${blogId}/comments`)
}

export const postComBlog = (blogId, values)=>{
    return api.post(`/api/blog/${blogId}/comments`, values)
}

export const deleteComBlog = (blogId, commentId)=>{
    return api.delete(`/api/blog/${blogId}/comments/${commentId}`)
}

export const deleteAllComBlog = (blogId)=>{
    return api.delete(`/api/blog/${blogId}/comments`)
}

// Reply API
export const postRepBlog = (blogId, commentId, values)=>{
    return api.post(`/api/blog/${blogId}/comments/${commentId}/replies`, values)
}

export const deleteRepBlog = (blogId, commentId, replyId)=>{
    return api.delete(`/api/blog/${blogId}/comments/${commentId}/replies/${replyId}`)
}

// Sending Reply Email API
export const postSGBlogReply = (blogId, commentId)=>{
    return api.post(`/api/blog/${blogId}/comments/${commentId}/sentEmail`)
}