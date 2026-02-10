import { useFormik } from 'formik';
import { memo, useEffect, useState } from 'react'
import { validationAdminReviewSchema } from '../../../schema';
import { useConfirmAlert } from '../../../context/ConfirmProvider';

const AdminReviewForm = ({ adminReviewForm, showForm, toggleForm, reviewEdit, setReviewEdit, reviewUpdating, setReviewUpdating, reviewSending, setReviewSending, addReview, updateReviewData, updateData, setUpdateData }) => {

    const { confirm } = useConfirmAlert();

    useEffect(()=>{
        updateData && setInitialValues({
            id : updateData._id || "",
            reviewBy : updateData.reviewBy || "",
            reviewText : updateData.reviewText || "",
            profileImage : updateData.profileImageData ? {
                name: updateData.profileImageData?.filename || "",
                path: updateData.profileImageData?.path || "",
                url: updateData.profileImageData?.url || "",
            } : "",
        })
    },[updateData]);

    // For handling Form data
    const [initialValues, setInitialValues] = useState({
        reviewBy: "",
        reviewText: "",
        profileImage: ""
    });

    console.log("updateData: ", updateData);
    console.log("initialValues: ", initialValues);

    const resetAll = () => {
        setReviewEdit(false);
        setUpdateData({});
    };

    const handleCancelUpdate = async()=>{
        const confirmed = await confirm("Are you sure you want to cancel your update?");
        if (confirmed) {
            resetAll();
        }
    };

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
    <>
        <div className="sub-container text-center" ref={adminReviewForm}>
            <button type="submit" className="add-button" onClick={toggleForm}>{showForm ? "Remove Form" : "Add Review"}</button>
        </div>
        {showForm &&
            <div className="sub-container">
                <div className="row">
                    <div className="col-lg-8 col-lg-offset-2 col-sm-12 col-xs-12 text-center">
                        <div className="contactForm">
                            <h1>{reviewEdit ? "Update" : "Add"} <span>Review</span></h1>
                            <form onSubmit={handleSubmit} id="" autoComplete="off">
                                <div className="adminContactDiv">
                                    <input className={`required ${errors.reviewBy && touched.reviewBy ? "border-danger": ""} mb-3`} type="text" placeholder="Review By" name="reviewBy" value={values.reviewBy} onChange={handleChange} onBlur={handleBlur}/>

                                    <label className={`required ${errors.profileImage && touched.profileImage ? "border-danger": ""} custom_file_upload me-0 mb-3`}>
                                        <input className={`required ${errors.profileImage && touched.profileImage ? "border-danger": ""}`} type= "file" accept=".jpg, .jpeg, .png, .webp" id="profileImage" name="profileImage" onClick={(event)=> event.target.value = null} onChange={(event)=>{ setFieldValue("profileImage", event.currentTarget.files[0])}} onBlur={handleBlur} hidden/>
                                        { values.profileImage ? values.profileImage.name : "Upload Profile Image" }
                                    </label>
                                </div>

                                <textarea className={`required ${errors.reviewText && touched.reviewText ? "border-danger": ""} m-0`} placeholder="Review" name="reviewText" value={values.reviewText} onChange={handleChange} onBlur={handleBlur}/>

                                {errors.reviewBy && touched.reviewBy && errors.reviewBy !== "Required" ? <p className="text-danger">{errors.reviewBy}</p> : ""}
                                {errors.profileImage && touched.profileImage && errors.profileImage !== "Required" ? <p className="text-danger">{errors.profileImage}</p> : ""}

                                <div className="submitButton">
                                    <button disabled={isSubmitting} type="submit">{reviewEdit ? `${reviewUpdating ? "Updating..." : "Update"}` : `${reviewSending ? "Submitting..." : "Submit"}`}</button>
                                    {reviewEdit && <button type="button" onClick={handleCancelUpdate}>Cancel</button>}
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

export default memo(AdminReviewForm);