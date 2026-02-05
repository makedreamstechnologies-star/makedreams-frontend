import { useFormik } from 'formik';
import { memo, useEffect, useState } from 'react'
import { validationAdminFunFactSchema } from '../../../schema';
import { useConfirmAlert } from '../../../context/ConfirmProvider';

const AdminFunFactsForm = ({ adminFunFactForm, showForm, toggleForm, funFactEdit, setFunFactEdit, funFactUpdate, setFunFactUpdate, funFactSend, setFunFactSend, addFunFact, updateFF, updateData, setUpdateData }) => {

    const { confirm } = useConfirmAlert();

    useEffect(()=>{
        updateData && setInitialValues({
            id : updateData._id || "",
            label : updateData.label || "",
            count : updateData.count || "",
        })
    },[updateData]);

    // For handling Form data
    const [initialValues, setInitialValues] = useState({
        id: "",
        label: "",
        count: "",
    });

    const resetAll = () => {
        setFunFactEdit(false);
        setUpdateData({});
        toggleForm();
    };

    const handleCancelUpdate = async()=>{
        const confirmed = await confirm("Are you sure you want to cancel your update?");
        if (confirmed) {
            resetAll();
        }
    };

    const { values, errors, touched, handleChange, handleBlur, handleSubmit, isSubmitting } = useFormik({
        initialValues,
        enableReinitialize: true,
        validationSchema: validationAdminFunFactSchema,
        onSubmit: (values, action) => {
            if (funFactEdit) {
                setFunFactUpdate(true);
                updateFF(values);
            }
            action.resetForm();
        }
    });

  return (
    <>
        <div className="sub-container text-center" ref={adminFunFactForm}>
        </div>
        {showForm &&
            <div className="sub-container">
                <div className="row">
                    <div className="col-lg-8 col-lg-offset-2 col-sm-12 col-xs-12 text-center">
                        <div className="contactForm">
                            <h1>{funFactEdit ? "Update" : "Add"} <span>Fun Fact</span></h1>
                            <form onSubmit={handleSubmit} id="" autoComplete="off">
                                <div className="adminContactDiv">
                                    <input className={`required ${errors.label && touched.label ? "border-danger": ""}`} type="text" placeholder="Label" name="label" value={values.label} onChange={handleChange} onBlur={handleBlur} disabled={funFactEdit || !funFactSend}/>

                                    <input className={`required ${errors.count && touched.count ? "border-danger": ""} me-0`} type="text" placeholder="Counter" name="count" value={values.count} onChange={handleChange} onBlur={handleBlur} disabled={!funFactEdit || funFactSend}/>
                                </div>

                                {errors.count && touched.count && errors.count !== "Required" ? <p className="text-danger">{errors.count}</p> : ""}

                                {funFactEdit ?
                                    <div className="submitButton">
                                        <button disabled={isSubmitting} type="submit">{funFactEdit ? `${funFactUpdate ? "Updating..." : "Update"}` : `${funFactSend ? "Submitting..." : "Submit"}`}</button>
                                        {funFactEdit && <button type="button" onClick={handleCancelUpdate}>Cancel</button>}
                                    </div>
                                    : null
                                }
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        }
    </>
  )
}

export default memo(AdminFunFactsForm);