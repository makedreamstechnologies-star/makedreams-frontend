import { useFormik } from 'formik';
import { memo, useEffect, useState } from 'react'
import { validationAdminMemSchema } from '../../../schema';
import { useConfirmAlert } from '../../../context/ConfirmProvider';

const AdminMemberForm = ({ adminMemForm, showForm, toggleForm, memEdit, setMemEdit, memUpdating, setMemUpdating, memSending, setMemSending, addMemData, updateMemData, updateData, setUpdateData }) => {

    const { confirm } = useConfirmAlert();

    useEffect(()=>{
        updateData && setInitialValues({
            id : updateData._id || "",
            name : updateData.name || "",
            designation : updateData.designation || "",
            profileImage : updateData.profileImageData && updateData.profileImageData.url ? {
                name: updateData.profileImageData.filename,
                path: updateData.profileImageData.path,
                url: updateData.profileImageData.url,
            } : ""
        })
    },[updateData]);

    // For handling Form data
    const [initialValues, setInitialValues] = useState({
        id: "",
        name: "",
        designation: "",
        profileImage: "",
    });

    const resetAll = () => {
        setMemEdit(false);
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
        validationSchema: validationAdminMemSchema,
        enableReinitialize: true,
        onSubmit: (values, action) => {
            const formData = new FormData();
            for (const key in values) {
                formData.append(key, values[key]);
            }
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
    <>
        <div className="sub-container text-center" ref={adminMemForm}>
            <button type="submit" className="add-button" onClick={toggleForm}>{showForm ? "Remove Form" : "Add Member"}</button>
        </div>
        {showForm &&
            <div className="sub-container">
                <div className="row">
                    <div className="col-lg-8 col-lg-offset-2 col-sm-12 col-xs-12 text-center">
                        <div className="contactForm">
                            <h1>{memEdit ? "Update" : "Add"} <span>Member's Details</span></h1>
                            <form onSubmit={handleSubmit} className="jobOpening_form" autoComplete="on">
                                {/* <div className="adminContactDiv"> */}
                                <input className={`required ${errors.name && touched.name ? "border-danger": ""} me-0 mb-0`} type="text" placeholder="Name" name="name" value={values.name} onChange={handleChange} onBlur={handleBlur} autoComplete="name"/>

                                <input className={`required ${errors.designation && touched.designation ? "border-danger": ""} me-0 mb-0`} type="text" placeholder="Designation" name="designation" value={values.designation} onChange={handleChange} onBlur={handleBlur} autoComplete="organization-title"/>
                                {/* </div> */}
                                {/* <div className="adminContactDiv"> */}
                                    {/* <input className={`required ${errors.url && touched.url ? "border-danger": ""} me-3 mb-3`} type="url" placeholder="LinkedIn" name="url" value={values.url} onChange={handleChange} onBlur={handleBlur} autoComplete="url"/> */}

                                <label className={`required ${errors.profileImage && touched.profileImage ? "border-danger": ""} custom_file_upload me-0 mb-0`}>
                                    <input className={`required ${errors.profileImage && touched.profileImage ? "border-danger": ""}`} type= "file" accept=".jpg, .jpeg, .png, .webp" id="profileImage" name="profileImage" onClick={(event)=> event.target.value = null} onChange={(event)=>{ setFieldValue("profileImage", event.currentTarget.files[0])}} onBlur={handleBlur} autoComplete="off" hidden/>
                                    { values.profileImage ? values.profileImage.name : "Upload Image" }
                                </label>
                                {/* </div> */}

                                {errors.profileImage && touched.profileImage && errors.profileImage !== "Required" ? <p className="mb-4 text-danger w-100">{errors.profileImage}</p> : ""}

                                <div className="submitButton">
                                    <button disabled={isSubmitting} type="submit">{memEdit ? `${memUpdating ? "Updating..." : "Update"}` : `${memSending ? "Submitting..." : "Submit"}`}</button>
                                    {memEdit && <button type="button" onClick={handleCancelUpdate}>Cancel</button>}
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

export default memo(AdminMemberForm);