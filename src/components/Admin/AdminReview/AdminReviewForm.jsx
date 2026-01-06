import { useFormik } from 'formik';
import { memo, useEffect, useState } from 'react'
import { validationAdminReviewSchema } from '../../../schema';

const AdminReviewForm = ({ adminReviewForm, reviewEdit, reviewUpdating, setReviewUpdating, reviewSending, setReviewSending, addReview, updateReviewData, updateData }) => {

    useEffect(()=>{
        updateData && setInitialValues({
            id : updateData._id || "",
            reviewBy : updateData.reviewBy || "",
            reviewText : updateData.reviewText || "",
            profileImage : updateData.profileImageData && updateData.profileImageData.url ? {
                name: updateData.profileImageData?.filename || "",
                url: updateData._id ? updateData.profileImageData.url : ""
            } : "",
        })
    },[updateData]);

    // For handling Form data
    const [initialValues, setInitialValues] = useState({
        reviewBy: "",
        reviewText: "",
        profileImage: ""
    });

    const { values, errors, touched, handleChange, handleBlur, handleSubmit, isSubmitting, setFieldValue } = useFormik({
        initialValues,
        validationSchema: validationAdminReviewSchema,
        enableReinitialize: true,
        onSubmit: (values, action) => {
            const formData = new FormData();
            for (const key in values) {
                formData.append(key, values[key]);
            }

            if (reviewEdit) {
                setReviewUpdating(true);
                updateReviewData(formData);
            } else{
                setReviewSending(true);
                addReview(formData);
            }
            action.resetForm();
        }
    });

  return (
    <section className="contactArea commonSection" ref={adminReviewForm}>
        <div className="container">
            <div className="row">
                <div className="col-lg-8 col-lg-offset-2 col-sm-12 col-xs-12 text-center">
                    <div className="contactForm">
                        <h1>Post <span>Review</span></h1>
                        <form onSubmit={handleSubmit} id="" autoComplete="off">
                            <div className="adminContactDiv">
                                <input className={`required ${errors.reviewBy && touched.reviewBy ? "border-danger": ""} mb-3`} type="text" placeholder="Review By" name="reviewBy" value={values.reviewBy} onChange={handleChange} onBlur={handleBlur}/>

                                <label className={`required ${errors.profileImage && touched.profileImage ? "border-danger": ""} custom_file_upload me-0 mb-3`}>
                                    <input className={`required ${errors.profileImage && touched.profileImage ? "border-danger": ""}`} type= "file" accept=".jpg, .jpeg, .png, .webp" id="profileImage" name="profileImage" onClick={(event)=> event.target.value = null} onChange={(event)=>{ setFieldValue("profileImage", event.currentTarget.files[0])}} onBlur={handleBlur} hidden/>
                                    { values.profileImage ? values.profileImage.name : "Upload Profile Image" }
                                </label>
                            </div>
                            {errors.profileImage && touched.profileImage && errors.profileImage !== "Required" ? <p className="mb-4 text-danger admin-form-error">{errors.profileImage}</p> : ""}

                            <textarea className={`required ${errors.reviewText && touched.reviewText ? "border-danger": ""} m-0`} placeholder="Review" name="reviewText" value={values.reviewText} onChange={handleChange} onBlur={handleBlur}/>

                            <button disabled={isSubmitting} type="submit">{reviewEdit ? `${reviewUpdating ? "Updating..." : "Update"}` : `${reviewSending ? "Posting..." : "Post"}`}</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </section>
  )
}

export default memo(AdminReviewForm);