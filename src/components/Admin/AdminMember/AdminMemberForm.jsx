import { useFormik } from 'formik';
import { memo, useEffect, useState } from 'react'
import { validationAdminMemSchema } from '../../../schema';

const AdminMemberForm = ({ adminMemForm, memEdit, memUpdating, setMemUpdating, memSending, setMemSending, addMemData, updateMemData, updateData }) => {

    useEffect(()=>{
        updateData && setInitialValues({
            id : updateData._id || "",
            name : updateData.name || "",
            designation : updateData.designation || "",
            url: updateData.url || "",
            profileImage : updateData.profileImageData && updateData.profileImageData.url ? {
                name: updateData.profileImageData?.filename || "",
                url: updateData._id ? updateData.profileImageData.url : ""
                // url: updateData._id ? `${import.meta.env.VITE_API_KEY}/api/member/image/${updateData._id}` : ""
            } : ""
        })
    },[updateData]);

    // For handling Form data
    const [initialValues, setInitialValues] = useState({
        id: "",
        name: "",
        designation: "",
        url: "",
        profileImage: "",
    });

    const { values, errors, touched, handleChange, handleBlur, handleSubmit, isSubmitting, setFieldValue } = useFormik({
        initialValues,
        validationSchema: validationAdminMemSchema,
        enableReinitialize: true,
        onSubmit: (values, action) => {
            const formData = new FormData();
            for (const key in values) {
                formData.append(key, values[key]);
            }
            // for (let [key, value] of formData.entries()) {
            //     console.log(`${key}:`, value);
            // }

            if (memEdit) {
                setMemUpdating(true);
                updateMemData(formData);
            } else{
                setMemSending(true);
                addMemData(formData);
            }
            action.resetForm();
        }
    });

  return (
    <section className="contactArea commonSection" ref={adminMemForm}>
        <div className="container">
            <div className="row">
                <div className="col-lg-8 col-lg-offset-2 col-sm-12 col-xs-12 text-center">
                    <div className="contactForm">
                        <h1>Post <span>Member's Details</span></h1>
                        <form onSubmit={handleSubmit} id="" autoComplete="on">
                            <div className="adminContactDiv">
                                <input className={`required ${errors.name && touched.name ? "border-danger": ""} mb-3`} type="text" placeholder="Name" name="name" value={values.name} onChange={handleChange} onBlur={handleBlur} autoComplete="name"/>

                                <input className={`required ${errors.designation && touched.designation ? "border-danger": ""} me-0 mb-3`} type="text" placeholder="Designation" name="designation" value={values.designation} onChange={handleChange} onBlur={handleBlur} autoComplete="organization-title"/>
                            </div>
                            <div className="adminContactDiv">
                                <input className={`required ${errors.url && touched.url ? "border-danger": ""} me-3 mb-3`} type="url" placeholder="LinkedIn" name="url" value={values.url} onChange={handleChange} onBlur={handleBlur} autoComplete="url"/>

                                <label className={`required ${errors.profileImage && touched.profileImage ? "border-danger": ""} custom_file_upload me-0 mb-3`}>
                                    <input className={`required ${errors.profileImage && touched.profileImage ? "border-danger": ""}`} type= "file" accept=".jpg, .jpeg, .png, .webp" id="profileImage" name="profileImage" onClick={(event)=> event.target.value = null} onChange={(event)=>{ setFieldValue("profileImage", event.currentTarget.files[0])}} onBlur={handleBlur} autoComplete="off" hidden/>
                                    { values.profileImage ? values.profileImage.name : "Upload Image" }
                                </label>
                            </div>

                            {errors.profileImage && touched.profileImage && errors.profileImage !== "Required" ? <p className="mb-4 text-danger w-100">{errors.profileImage}</p> : ""}

                            <button disabled={isSubmitting} type="submit">{memEdit ? `${memUpdating ? "Updating..." : "Update"}` : `${memSending ? "Posting..." : "Post"}`}</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </section>
  )
}

export default memo(AdminMemberForm);