import { useFormik } from 'formik';
import { memo, useEffect, useRef, useState } from 'react'
import { validationAdminEventSchema } from '../../../schema';
import { useConfirmAlert } from '../../../context/ConfirmProvider';
import useAutoResizeTextarea from '../../../hooks/useAutoResizeTextarea';
import useScrollToRef from '../../../hooks/useScrollToRef';

const AdminEventForm = ({ adminEveForm, showForm, toggleForm, eveEdit, setEveEdit, eveUpdating, setEveUpdating, eveSending, setEveSending, addEveData, updateEveData, updateData, setUpdateData, categoryList }) => {

    const { confirm } = useConfirmAlert();
    const textareaRef = useRef(null);
    const formTop = useRef(null);
    const scrollToTop = useScrollToRef(formTop);

    useEffect(()=>{
        updateData && setInitialValues({
            id : updateData._id || "",
            category : updateData.category?.key || "",
            title : updateData.title || "",
            description : updateData.description || "",
            singleImage : updateData.singleImageData && updateData.singleImageData.url ? {
                name: updateData.singleImageData.filename,
                path: updateData.singleImageData?.path,
                url: updateData.singleImageData?.url,
            } : "",
            multipleImages: updateData.multipleImagesData ? updateData.multipleImagesData.map((curImg, index)=>({
                name: curImg.filename,
                path: curImg.path,
                url: curImg.url,
            })) : [],
            video : updateData.videoData && updateData.videoData.url ? {
                name: updateData.videoData.filename,
                path: updateData.videoData.path,
                url: updateData.videoData.url,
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

    const resetAll = () => {
        setEveEdit(false);
        setUpdateData({});
    };

    const handleCancelUpdate = async()=>{
        const confirmed = await confirm("Are you sure you want to cancel your update?");
        if (confirmed) {
            resetAll();
            scrollToTop();
        }
    };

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
            scrollToTop();
        }
    });

    useAutoResizeTextarea(textareaRef, values.description);

  return (
    <>
        <div className="sub-container text-center" ref={adminEveForm}>
            <button type="submit" className="add-button" onClick={toggleForm}>{showForm ? "Remove Form" : "Add Event"}</button>
        </div>
        {showForm &&
            <div className="sub-container">
                <div className="row">
                    <div className="col-lg-8 col-lg-offset-2 col-sm-12 col-xs-12 text-center">
                        <div className="contactForm">
                            <h1 ref={formTop}>{eveEdit ? "Update" : "Add"} <span>Event's Details</span></h1>
                            <form onSubmit={handleSubmit} id="" autoComplete="off">
                                <div className="adminContactDiv">
                                    <input className={`required ${errors.title && touched.title ? "border-danger": ""} w-100 mb-3 me-0`} type="text" placeholder="Title" name="title" value={values.title} onChange={handleChange} onBlur={handleBlur}/>
                                </div>
                                <div className="adminContactDiv">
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
                                </div>
                                <div className="adminContactDiv">
                                    {/* <div className="img-video-form"> */}
                                        <label className={`required ${errors.multipleImages && touched.multipleImages ? "border-danger": ""} custom_file_upload mb-3`}>
                                            <input className={`required ${errors.multipleImages && touched.multipleImages ? "border-danger": ""}`} type= "file" accept=".jpg, .jpeg, .png, .webp" multiple id="multipleImages" name="multipleImages" onClick={(event)=> event.target.value = null} 
                                            onChange={(event)=>{const files = Array.from(event.currentTarget.files);
                                                setFieldValue("multipleImages", files);}} onBlur={handleBlur} hidden/>
                                            {values.multipleImages?.length ? `${values.multipleImages.length} image(s) selected` : "Upload Images"}
                                        </label>

                                        <label className={`required ${errors.video && touched.video ? "border-danger": ""} custom_file_upload me-0 mb-3`}>
                                            <input className={`required ${errors.video && touched.video ? "border-danger": ""}`} type= "file" accept="video/*" id="video" name="video" onClick={(event)=> event.target.value = null} onChange={(event)=>{ setFieldValue("video", event.currentTarget.files[0])}} onBlur={handleBlur} hidden/>
                                            { values.video ? values.video.name : "Upload Video" }
                                        </label>
                                    {/* </div> */}
                                </div>

                                <textarea ref={textareaRef} className={`required ${errors.description && touched.description ? "border-danger": ""} m-0`} placeholder="Description. Use html tags h5, p, ul, li for better styling." name="description" value={values.description} onChange={handleChange} onBlur={handleBlur}/>

                                {errors.title && touched.title && errors.title !== "Required" ? <p className="text-danger">{errors.title}</p> : ""}
                                {errors.singleImage && touched.singleImage && errors.singleImage !== "Required" ? <p className="text-danger">{errors.singleImage}</p> : ""}
                                {errors.multipleImages && touched.multipleImages && errors.multipleImages !== "Required" ? <p className=" text-danger">{errors.multipleImages}</p> : ""}
                                {errors.video && touched.video && errors.video !== "Required" ? <p className="text-danger">{errors.video}</p> : ""}

                                <div className="submitButton">
                                    <button disabled={isSubmitting} type="submit">{eveEdit ? `${eveUpdating ? "Updating..." : "Update"}` : `${eveSending ? "Submitting..." : "Submit"}`}</button>
                                    {eveEdit && <button type="button" onClick={handleCancelUpdate}>Cancel</button>}
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        }
    </>
  )
}

export default memo(AdminEventForm);