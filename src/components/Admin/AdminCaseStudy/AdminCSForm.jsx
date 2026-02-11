import { useFormik } from 'formik';
import { memo, useEffect, useRef, useState } from 'react'
import { validationAdminCSSchema } from '../../../schema';
import { useConfirmAlert } from '../../../context/ConfirmProvider';
import useAutoResizeTextarea from '../../../hooks/useAutoResizeTextarea';
import useScrollToRef from '../../../hooks/useScrollToRef';

const AdminCSForm = ({ adminCsForm, showForm, toggleForm, csEdit, setCsEdit, csUpdating, setCsUpdating, csSending, setCsSending, addCsData, updateCsData, updateData, setUpdateData }) => {

    const { confirm } = useConfirmAlert();
    const textareaRef = useRef(null);
    const formTop = useRef(null);
    const scrollToTop = useScrollToRef(formTop);

    useEffect(()=>{
        updateData && setInitialValues({
            id : updateData._id || "",
            title : updateData.title || "",
            summary: updateData.summary || "",
            description : updateData.description || "",
            csImage : updateData.csImageData ? {
                name: updateData.csImageData.filename,
                path: updateData.csImageData.path,
                url: updateData.csImageData.url,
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

    const resetAll = () => {
        setCsEdit(false);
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
            scrollToTop();
        }
    });

    useAutoResizeTextarea(textareaRef, values.description);

  return (
    <>
      {/* <section className="contactArea commonSection" ref={adminCsForm}>
        <div className="container"> */}
        <div className="sub-container text-center" ref={adminCsForm}>
            <button type="submit" className="add-button" onClick={toggleForm}>{showForm ? "Remove Form" : "Add Case Study"}</button>
        </div>
        {showForm &&
            <div className="sub-container">
                <div className="row">
                    <div className="col-lg-8 col-lg-offset-2 col-sm-12 col-xs-12 text-center">
                        <div className="contactForm">
                            <h1 ref={formTop}>{csEdit ? "Update" : "Add"} <span>Case Study</span></h1>
                            <form onSubmit={handleSubmit} id="" autoComplete="off">
                                <div className="adminContactDiv">
                                    <input className={`required ${errors.title && touched.title ? "border-danger": ""} mb-3`} type="text" placeholder="Title" name="title" value={values.title} onChange={handleChange} onBlur={handleBlur}/>

                                    <label className={`required ${errors.csImage && touched.csImage ? "border-danger": ""} custom_file_upload me-0 mb-3`}>
                                        <input className={`required ${errors.csImage && touched.csImage ? "border-danger": ""}`} type= "file" accept=".jpg, .jpeg, .png, .webp" id="csImage" name="csImage" onClick={(event)=> event.target.value = null} onChange={(event)=>{ setFieldValue("csImage", event.currentTarget.files[0])}} onBlur={handleBlur} hidden/>
                                        { values.csImage ? values.csImage.name : "Upload Image" }
                                    </label>
                                </div>

                                <input className={`required ${errors.summary && touched.summary ? "border-danger": ""} w-100 mb-3`} type="text" placeholder="Summary" name="summary" value={values.summary} onChange={handleChange} onBlur={handleBlur}/>

                                <textarea ref={textareaRef} className={`required ${errors.description && touched.description ? "border-danger": ""} m-0`} placeholder="Description" name="description" value={values.description} onChange={handleChange} onBlur={handleBlur}/>

                                <p className="text-dark">Instructions:- Use h5, p, ul, li HTML tags in the description for better styling.</p>

                                {errors.csImage && touched.csImage && errors.csImage !== "Required" ? <p className="text-danger">{errors.csImage}</p> : ""}

                                {errors.title && touched.title && errors.title !== "Required" ? <p className="text-danger">{errors.title}</p> : ""}
                                {errors.summary && touched.summary && errors.summary !== "Required" ? <p className="text-danger">{errors.summary}</p> : ""}

                                <div className="submitButton">
                                    <button disabled={isSubmitting} type="submit">{csEdit ? `${csUpdating ? "Updating..." : "Update"}` : `${csSending ? "Submitting..." : "Submit"}`}</button>

                                    {csEdit && <button type="button" onClick={handleCancelUpdate}>Cancel</button>}
                                </div>

                            </form>
                        </div>
                    </div>
                </div>
            </div>
        }
        {/* </div>
      </section> */}
    </>
  )
};

export default memo(AdminCSForm);