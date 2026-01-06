import { useFormik } from 'formik';
import { memo, useEffect, useState } from 'react'
import { validationAdminEventSchema } from '../../../schema';

const AdminEventForm = ({ adminEveForm, eveEdit, eveUpdating, setEveUpdating, eveSending, setEveSending, addEveData, updateEveData, updateData, categoryList }) => {

    useEffect(()=>{
        updateData && setInitialValues({
            id : updateData._id || "",
            category : updateData.category?.key || "",
            // category : updateData.category ? updateData.category.map(t => t.key) : "",
            title : updateData.title || "",
            description : updateData.description || "",
            singleImage : updateData.singleImageData && updateData.singleImageData.url ? {
                name: updateData.singleImageData?.filename || "",
                url: updateData._id ? updateData.singleImageData.url : ""
                // url: updateData._id ? `${import.meta.env.VITE_API_KEY}/api/events/image/${updateData._id}` : ""
            } : "",
            multipleImages: updateData.multipleImagesData ? updateData.multipleImagesData.map((curImg, index)=>({
                name: curImg?.filename || "",
                url: updateData._id ? curImg.url : ""
                // url: updateData._id ? `${import.meta.env.VITE_API_KEY}/api/events/image/${updateData._id}/${index}` : ""
            })) : [],
            video : updateData.videoData && updateData.videoData.url ? {
                name: updateData.videoData?.filename || "",
                url: updateData._id ? updateData.videoData.url : ""
                // url: updateData._id ? `${import.meta.env.VITE_API_KEY}/api/events/video/${updateData._id}` : ""
            } : "",
        })
    },[updateData]);

    // For handling Form data
    const [initialValues, setInitialValues] = useState({
        id: "",
        title: "",
        category: "",
        description: "",
        singleImage: "",
        multipleImages: [],
        video: ""
    });

    const { values, errors, touched, handleChange, handleBlur, handleSubmit, isSubmitting, setFieldValue } = useFormik({
        initialValues,
        validationSchema: validationAdminEventSchema,
        enableReinitialize: true,
        onSubmit: (values, action) => {
            const selectedCategory = categoryList.find(t => t.key === values.category);
            const formData = new FormData();
            for (const key in values) {
                if (key === "category") {
                    formData.append(key, JSON.stringify(selectedCategory));
                } else if (key === "multipleImages") {
                    for (let i = 0; i < values.multipleImages.length; i++) {
                        formData.append("multipleImages", values.multipleImages[i]);
                    }
                    formData.append("multipleImages", values.multipleImages);
                } else {
                    formData.append(key, values[key]);
                }
            }
            // for (let [key, value] of formData.entries()) {
            //     console.log(`${key}:`, value);
            // }

            if (eveEdit) {
                setEveUpdating(true);
                try {
                    updateEveData(formData);
                } catch (error) {
                    action.resetForm();
                }
            } else{
                setEveSending(true);
                addEveData(formData);
                action.resetForm();
            }
            action.resetForm();
        }
    });

  return (
    <>
      <section className="contactArea commonSection" ref={adminEveForm}>
        <div className="container">
            <div className="row">
                <div className="col-lg-8 col-lg-offset-2 col-sm-12 col-xs-12 text-center">
                        <div className="contactForm">
                            <h1>Post <span>Event's Details</span></h1>
                            <form onSubmit={handleSubmit} id="" autoComplete="off">
                                <input className={`required ${errors.title && touched.title ? "border-danger": ""} w-100 mb-3`} type="text" placeholder="Title" name="title" value={values.title} onChange={handleChange} onBlur={handleBlur}/>
                                {/* <div className="adminContactDiv"> */}
                                    <select className={`required ${errors.category && touched.category ? "border-danger": ""} mb-3 select_form`} type="text" id="category" name="category" value={values.category} onChange={handleChange} onBlur={handleBlur}>
                                        <option value="" disabled>-- Select Category--</option>
                                        { categoryList && categoryList.map((curCItem, index)=>{
                                                return(
                                                    <option key={index} value={curCItem.key} className="admin-option">{curCItem.label}</option>
                                                )
                                            })
                                        }
                                    </select>

                                    <label className={`required ${errors.singleImage && touched.singleImage ? "border-danger": ""} custom_file_upload me-0 mb-3`}>
                                        <input className={`required ${errors.singleImage && touched.singleImage ? "border-danger": ""}`} type= "file" accept=".jpg, .jpeg, .png, .webp" id="singleImage" name="singleImage" onClick={(event)=> event.target.value = null} onChange={(event)=>{ setFieldValue("singleImage", event.currentTarget.files[0])}} onBlur={handleBlur} hidden/>
                                        { values.singleImage ? values.singleImage.name : "Upload Image" }
                                    </label>
                                {/* </div> */}
                                <div className="adminContactDiv">
                                    {/* <div className="img-video-form"> */}
                                        <label className={`required ${errors.multipleImages && touched.multipleImages ? "border-danger": ""} custom_file_upload mb-3`}>
                                            <input className={`required ${errors.multipleImages && touched.multipleImages ? "border-danger": ""}`} type= "file" accept=".jpg, .jpeg, .png, .webp" multiple id="multipleImages" name="multipleImages" onClick={(event)=> event.target.value = null} onChange={(event)=>{const files = Array.from(event.currentTarget.files);
                                                                            setFieldValue("multipleImages", files);}} onBlur={handleBlur} hidden/>
                                            {values.multipleImages?.length ? `${values.multipleImages.length} image(s) selected` : "Upload Images"}
                                        </label>

                                        <label className={`required ${errors.video && touched.video ? "border-danger": ""} custom_file_upload me-0 mb-3`}>
                                            <input className={`required ${errors.video && touched.video ? "border-danger": ""}`} type= "file" accept="video/*" id="video" name="video" onClick={(event)=> event.target.value = null} onChange={(event)=>{ setFieldValue("video", event.currentTarget.files[0])}} onBlur={handleBlur} hidden/>
                                            { values.video ? values.video.name : "Upload Video" }
                                        </label>
                                    {/* </div> */}
                                </div>

                                <textarea className={`required ${errors.description && touched.description ? "border-danger": ""} m-0`} placeholder="Description" name="description" value={values.description} onChange={handleChange} onBlur={handleBlur}/>
                                {errors.singleImage && touched.singleImage && errors.singleImage !== "Required" ? <p className="text-danger">{errors.singleImage}</p> : ""}
                                {errors.multipleImages && touched.multipleImages && errors.multipleImages !== "Required" ? <p className=" text-danger">{errors.multipleImages}</p> : ""}
                                {errors.video && touched.video && errors.video !== "Required" ? <p className="text-danger">{errors.video}</p> : ""}

                                <button disabled={isSubmitting} type="submit">{eveEdit ? `${eveUpdating ? "Updating..." : "Update"}` : `${eveSending ? "Posting..." : "Post"}`}</button>
                            </form>
                        </div>
                </div>
            </div>
        </div>
      </section>
    </>
  )
}

export default memo(AdminEventForm);