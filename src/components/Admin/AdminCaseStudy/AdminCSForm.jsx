import { useFormik } from 'formik';
import { memo, useEffect, useState } from 'react'
import { validationAdminCSSchema } from '../../../schema';

const AdminCSForm = ({ adminCsForm, csEdit, csUpdating, setCsUpdating, csSending, setCsSending, addCsData, updateCsData, updateData }) => {

    useEffect(()=>{
        updateData && setInitialValues({
            id : updateData._id || "",
            title : updateData.title || "",
            summary: updateData.summary || "",
            description : updateData.description || "",
            csImage : updateData.csImageData && updateData.csImageData.url ? {
                name: updateData.csImageData?.filename || "",
                url: updateData._id ? updateData.csImageData.url : ""
            } : "",
        })
    },[updateData]);

    // For handling Form data
    const [initialValues, setInitialValues] = useState({
        id: "",
        title: "",
        summary: "",
        description: "",
        csImage: "",
        multipleImages: []
    });

    const { values, errors, touched, handleChange, handleBlur, handleSubmit, isSubmitting, setFieldValue } = useFormik({
        initialValues,
        validationSchema: validationAdminCSSchema,
        enableReinitialize: true,
        onSubmit: (values, action) => {
            const formData = new FormData();
            for (const key in values) {
                formData.append(key, values[key]);
            }
            if (csEdit) {
                setCsUpdating(true);
                updateCsData(formData);
            } else{
                setCsSending(true);
                addCsData(formData);
            }
            action.resetForm();
        }
    });

  return (
    <>
      <section className="contactArea commonSection" ref={adminCsForm}>
        <div className="container">
            <div className="row">
                <div className="col-lg-8 col-lg-offset-2 col-sm-12 col-xs-12 text-center">
                    <div className="contactForm">
                        <h1>Post <span>Case Study</span></h1>
                        <form onSubmit={handleSubmit} id="" autoComplete="off">
                            <div className="adminContactDiv">
                                <input className={`required ${errors.title && touched.title ? "border-danger": ""} mb-3`} type="text" placeholder="Title" name="title" value={values.title} onChange={handleChange} onBlur={handleBlur}/>

                                <label className={`required ${errors.csImage && touched.csImage ? "border-danger": ""} custom_file_upload me-0 mb-3`}>
                                    <input className={`required ${errors.csImage && touched.csImage ? "border-danger": ""}`} type= "file" accept=".jpg, .jpeg, .png, .webp" id="csImage" name="csImage" onClick={(event)=> event.target.value = null} onChange={(event)=>{ setFieldValue("csImage", event.currentTarget.files[0])}} onBlur={handleBlur} hidden/>
                                    { values.csImage ? values.csImage.name : "Upload Image" }
                                </label>
                            </div>

                            <input className={`required ${errors.summary && touched.summary ? "border-danger": ""} w-100 mb-3`} type="text" placeholder="Summary" name="summary" value={values.summary} onChange={handleChange} onBlur={handleBlur}/>

                            <textarea className={`required ${errors.description && touched.description ? "border-danger": ""} m-0`} placeholder="Description" name="description" value={values.description} onChange={handleChange} onBlur={handleBlur}/>
                            {errors.csImage && touched.csImage && errors.csImage !== "Required" ? <p className="text-danger">{errors.csImage}</p> : ""}

                            <button disabled={isSubmitting} type="submit">{csEdit ? `${csUpdating ? "Updating..." : "Update"}` : `${csSending ? "Posting..." : "Post"}`}</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
      </section>
    </>
  )
};

export default memo(AdminCSForm);