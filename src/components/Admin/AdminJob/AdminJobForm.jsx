import { useFormik } from 'formik';
import { memo, useEffect, useState } from 'react'
import { validationAdminJobSchema } from '../../../schema';

const AdminJobForm = ({ adminJobForm, jobEdit, jobUpdating, setJobUpdating, jobSending, setJobSending, addJobData, updateJobData, updateData }) => {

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
        }
    });

  return (
    <section className="contactArea commonSection" ref={adminJobForm}>
        <div className="container">
            <div className="row">
                <div className="col-lg-8 col-lg-offset-2 col-sm-12 col-xs-12 text-center">
                    <div className="contactForm">
                        <h1>Post <span>Job</span></h1>
                        <form onSubmit={handleSubmit} id="" autoComplete="off">
                            <div className="adminContactDiv">
                                <input className={`required ${errors.title && touched.title ? "border-danger": ""} mb-3`} type="text" placeholder="Title" name="title" value={values.title} onChange={handleChange} onBlur={handleBlur}/>

                                <input className={`required ${errors.position && touched.position ? "border-danger": ""} m-0 mb-3`} type="text" placeholder="Position" name="position" value={values.position} onChange={handleChange} onBlur={handleBlur}/>
                            </div>
                            <div className="adminContactDiv">
                                <input className={`required ${errors.experience && touched.experience ? "border-danger": ""} mb-3`} type="text" placeholder="Experience" name="experience" value={values.experience} onChange={handleChange} onBlur={handleBlur}/>

                                <input className={`required ${errors.qualification && touched.qualification ? "border-danger": ""} m-0 mb-3`} type="text" placeholder="Qualification" name="qualification" value={values.qualification} onChange={handleChange} onBlur={handleBlur}/>
                            </div>

                            <textarea className={`required ${errors.description && touched.description ? "border-danger": ""} m-0`} placeholder="Description" name="description" value={values.description} onChange={handleChange} onBlur={handleBlur}/>

                            <button disabled={isSubmitting} type="submit">{jobEdit ? `${jobUpdating ? "Updating..." : "Update"}` : `${jobSending ? "Sending..." : "Send"}`}</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </section>
  )
}

export default memo(AdminJobForm);