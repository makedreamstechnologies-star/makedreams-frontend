import { useFormik } from 'formik';
import { memo, useEffect, useRef, useState } from 'react'
import { validationAdminJobSchema } from '../../../schema';
import { useConfirmAlert } from '../../../context/ConfirmProvider';
import useAutoResizeTextarea from '../../../hooks/useAutoResizeTextarea';
import useScrollToRef from '../../../hooks/useScrollToRef';

const AdminJobForm = ({ adminJobForm, showForm, toggleForm, jobEdit, setJobEdit, jobUpdating, setJobUpdating, jobSending, setJobSending, addJobData, updateJobData, updateData, setUpdateData }) => {

    const { confirm } = useConfirmAlert();
    const textareaRef = useRef(null);
    const formTop = useRef(null);
    const scrollToTop = useScrollToRef(formTop);

    useEffect(()=>{
        updateData && setInitialValues({
            id : updateData._id || "",
            title : updateData.title || "",
            description : updateData.description || "",
            position : updateData.position || "",
            experience : updateData.experience || "",
            qualification : updateData.qualification || ""
        })
    },[updateData]);

    // For handling Form data
    const [initialValues, setInitialValues] = useState({
        id: "",
        title: "",
        description: "",
        position: "",
        experience: "",
        qualification: ""
    });

    const resetAll = () => {
        setJobEdit(false);
        setUpdateData({});
    };

    const handleCancelUpdate = async()=>{
        const confirmed = await confirm("Are you sure you want to cancel your update?");
        if (confirmed) {
            resetAll();
            scrollToTop();
        }
    };

    const { values, errors, touched, handleChange, handleBlur, handleSubmit, isSubmitting } = useFormik({
        initialValues,
        validationSchema: validationAdminJobSchema,
        enableReinitialize: true,
        onSubmit: (values, action) => {
            if (jobEdit) {
                setJobUpdating(true);
                updateJobData(values);
                action.resetForm();
            } else{
                setJobSending(true);
                addJobData(values);
                action.resetForm();
            }
            scrollToTop();
        }
    });

    useAutoResizeTextarea(textareaRef, values.description);

  return (
    <>
        <div className="sub-container text-center" ref={adminJobForm}>
            <button type="submit" className="add-button" onClick={toggleForm}>{showForm ? "Remove Form" : "Add Job"}</button>
        </div>
        {showForm &&
            <div className="sub-container">
                <div className="row">
                    <div className="col-lg-8 col-lg-offset-2 col-sm-12 col-xs-12 text-center">
                        <div className="contactForm">
                            <h1 ref={formTop}>{jobEdit ? "Update" : "Add"} <span>Job</span></h1>
                            <form onSubmit={handleSubmit} autoComplete="off">
                                <div className="adminContactDiv">
                                    <input className={`required ${errors.title && touched.title ? "border-danger": ""} mb-3`} type="text" placeholder="Title" name="title" value={values.title} onChange={handleChange} onBlur={handleBlur}/>

                                    <input className={`required ${errors.position && touched.position ? "border-danger": ""} m-0 mb-3`} type="text" placeholder="Position" name="position" value={values.position} onChange={handleChange} onBlur={handleBlur}/>
                                </div>
                                <div className="adminContactDiv">
                                    <input className={`required ${errors.experience && touched.experience ? "border-danger": ""} mb-3`} type="text" placeholder="Experience" name="experience" value={values.experience} onChange={handleChange} onBlur={handleBlur}/>

                                    <input className={`required ${errors.qualification && touched.qualification ? "border-danger": ""} m-0 mb-3`} type="text" placeholder="Qualification" name="qualification" value={values.qualification} onChange={handleChange} onBlur={handleBlur}/>
                                </div>

                                <textarea ref={textareaRef} className={`required ${errors.description && touched.description ? "border-danger": ""} m-0`} placeholder="Description" name="description" value={values.description} onChange={handleChange} onBlur={handleBlur}/>

                                <p className="text-dark">Instructions:- Use p, ul, li HTML tags in the description for better styling.</p>

                                <div className="submitButton">
                                    <button disabled={isSubmitting} type="submit">{jobEdit ? `${jobUpdating ? "Updating..." : "Update"}` : `${jobSending ? "Submitting..." : "Submit"}`}</button>
                                    {jobEdit && <button type="button" onClick={handleCancelUpdate}>Cancel</button>}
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

export default memo(AdminJobForm);