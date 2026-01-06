import { useFormik } from 'formik';
import { memo, useEffect, useRef, useState } from 'react'
import { validationAdminBlogSchema } from '../../../schema';

const AdminBlogForm = ({ adminBlogForm, blogEdit, setBlogEdit, blogUpdating, setBlogUpdating, blogSending, setBlogSending, addBlogData, updateBlogData, updateData, setUpdateData }) => {

    //updateData of Blog data
    useEffect(()=>{
        updateData && setInitialValues({
            id : updateData._id || "",
            title : updateData.title || "",
            full_name: updateData.full_name || "",
            summary: updateData.summary || "",
            description : updateData.description || "",
            blog_image : updateData.blog_image && updateData.blog_image.url ? {
                name: updateData.blog_image?.filename || "",
                url: updateData._id ? updateData.blog_image.url : ""
            } : "",
            status : 0,
        })
    },[updateData]);

    // For handling Form data
    const [initialValues, setInitialValues] = useState({
        title: "",
        full_name: "",
        summary: "",
        description: "",
        blog_image: "",
        status: 0
    });

    const resetAll = () => {
        setBlogEdit(false);
        setUpdateData({});
    };

    const submitType = useRef();
    const { values, errors, touched, handleChange, handleBlur, handleSubmit, isSubmitting, setFieldValue } = useFormik({
        initialValues,
        validationSchema: validationAdminBlogSchema,
        enableReinitialize: true,
        onSubmit: (values, action) => {
            const type = submitType.current;

            const formData = new FormData();
            for (const key in values) {
                formData.append(key, values[key]);
            }

            // for (let [key, value] of formData.entries()) {
            //     console.log(`${key}:`, value);
            // }

            if (type === "final") {
                values.status = 1;
                formData.set("status", values.status);
                if (blogEdit) {
                    setBlogUpdating(true);
                    updateBlogData(formData);
                } else if (!blogEdit) {
                    setBlogSending(true);
                    addBlogData(formData);
                }
            }
            if (type === "clear") resetAll();
            action.resetForm();
            resetAll();
        }
    });

  return (
    <>
        <section className="contactArea commonSection" ref={adminBlogForm}>
            <div className="container">
                <div className="row">
                    <div className="col-lg-8 col-lg-offset-2 col-sm-12 col-xs-12 text-center">
                        <div className="contactForm">
                            <h1>Post <span>Blog</span></h1>
                            <form onSubmit={handleSubmit} id="" autoComplete="on">
                                <div className="adminContactDiv">
                                    <input className={`required ${errors.title && touched.title ? "border-danger": ""} mb-3`} type="text" placeholder="Title" name="title" value={values.title} onChange={handleChange} onBlur={handleBlur} autoComplete="off"/>

                                    <input className={`required ${errors.full_name && touched.full_name ? "border-danger": ""} me-0 mb-3`} type="text" placeholder="Your Name" name="full_name" value={values.full_name} onChange={handleChange} onBlur={handleBlur} autoComplete="name"/>
                                </div>
                                <div className="adminContactDiv">
                                    <input className={`required ${errors.summary && touched.summary ? "border-danger": ""} mb-3`} type="text" placeholder="Summary" name="summary" value={values.summary} onChange={handleChange} onBlur={handleBlur} autoComplete="off"/>

                                    <label className={`required ${errors.blog_image && touched.blog_image ? "border-danger": ""} custom_file_upload me-0 mb-3`}>
                                        <input className={`required ${errors.blog_image && touched.blog_image ? "border-danger": ""}`} type= "file" accept=".jpg, .png, .webp" id="blog_image" name="blog_image" onClick={(event)=> event.target.value = null} onChange={(event)=>{ setFieldValue("blog_image", event.currentTarget.files[0])}} onBlur={handleBlur} autoComplete="off" hidden/>
                                        {typeof values.blog_image === "string"
                                            ? (values.blog_image.name || "Upload Image")
                                            : (values.blog_image?.name || "Upload Image")}
                                    </label>
                                </div>

                                <textarea className={`required ${errors.description && touched.description ? "border-danger": ""} m-0`} placeholder="Description" name="description" value={values.description} onChange={handleChange} onBlur={handleBlur} autoComplete="off"/>

                                {errors.blog_image && touched.blog_image && errors.blog_image !== "Required" ? <p className="text-danger">{errors.blog_image}</p> : ""}

                                <div className="submitButton">
                                    <button disabled={isSubmitting} type="submit" onClick={() => submitType.current = "final"} className="submitBtn">{blogEdit ? `${blogUpdating ? "Updating..." : "Update"}` : `${blogSending ? "Posting..." : "Post"}`}</button>

                                    <button disabled={isSubmitting} type="submit" onClick={() => submitType.current = "clear"}>Clear</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}

export default memo(AdminBlogForm);