import { useFormik } from 'formik';
import { memo, useEffect, useState } from 'react'
import { useConfirmAlert } from '../../../../context/ConfirmProvider';
import { validationAdminEveCatSchema } from '../../../../schema';

const AdminEveCateForm = ({ adminEveCateForm, showForm, toggleForm, eveCateEdit, setEveCateEdit, eveCateUpdate, setEveCateUpdate, eveCateSend, setEveCateSend, addEveCate, updateEveCate, updateData, setUpdateData }) => {

    const { confirm } = useConfirmAlert();

    useEffect(()=>{
        updateData && setInitialValues({
            id : updateData._id || "",
            key : updateData.key || "",
            label : updateData.label || "",
        })
    },[updateData]);

    // For handling Form data
    const [initialValues, setInitialValues] = useState({
        id: "",
        key: "",
        label: "",
    });

    const resetAll = () => {
        setEveCateEdit(false);
        setUpdateData({});
    };

    const handleCancelUpdate = async()=>{
        const confirmed = await confirm("Are you sure you want to cancel your update?");
        if (confirmed) {
            resetAll();
        }
    };

    const { values, errors, touched, handleChange, handleBlur, handleSubmit, isSubmitting } = useFormik({
        initialValues,
        validationSchema: validationAdminEveCatSchema,
        enableReinitialize: true,
        onSubmit: (values, action) => {
            if (eveCateEdit) {
                setEveCateUpdate(true);
                updateEveCate(values);
            } else{
                setEveCateSend(true);
                addEveCate(values);
            }
            action.resetForm();
        }
    });

  return (
    <>
        <div className="sub-container text-center" ref={adminEveCateForm}>
            <button type="submit" className="add-button" onClick={toggleForm}>{showForm ? "Remove Form" : "Add Event Category"}</button>
        </div>
        {showForm &&
            <div className="sub-container">
                <div className="row">
                    <div className="col-lg-8 col-lg-offset-2 col-sm-12 col-xs-12 text-center">
                        <div className="contactForm">
                            <h1>{eveCateEdit ? "Update" : "Add"} Category<span> for Events</span></h1>
                            <form onSubmit={handleSubmit} id="" autoComplete="off">
                                <div className="adminContactDiv">
                                    <input className={`required ${errors.key && touched.key ? "border-danger": ""}`} type="text" placeholder="Key" name="key" value={values.key} onChange={handleChange} onBlur={handleBlur}/>

                                    <input className={`required ${errors.label && touched.label ? "border-danger": ""} me-0`} type="text" placeholder="Label" name="label" value={values.label} onChange={handleChange} onBlur={handleBlur}/>
                                </div>

                                {errors.key && touched.key && errors.key !== "Required" ? <p className="text-danger">{errors.key}</p> : ""}
                                {errors.label && touched.label && errors.label !== "Required" ? <p className="text-danger">{errors.label}</p> : ""}

                                <div className="submitButton">
                                    <button disabled={isSubmitting} type="submit">{eveCateEdit ? `${eveCateUpdate ? "Updating..." : "Update"}` : `${eveCateSend ? "Submitting..." : "Submit"}`}</button>
                                    {eveCateEdit && <button type="button" onClick={handleCancelUpdate}>Cancel</button>}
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

export default memo(AdminEveCateForm);