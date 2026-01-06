import { useFormik } from 'formik';
import { memo, useEffect, useState } from 'react'
import { validationAdminFunFactSchema } from '../../../schema';

const AdminFunFactsForm = ({ adminFunFactForm, funFactEdit, funFactUpdate, setFunFactUpdate, funFactSend, setFunFactSend, addFunFact, updateFF, updateData }) => {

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

    const { values, errors, touched, handleChange, handleBlur, handleSubmit, isSubmitting } = useFormik({
        initialValues,
        enableReinitialize: true,
        validationSchema: validationAdminFunFactSchema,
        onSubmit: (values, action) => {
            if (funFactEdit) {
                setFunFactUpdate(true);
                updateFF(values);
            } else{
                setFunFactSend(true);
                addFunFact(values);
            }
            action.resetForm();
        }
    });

  return (
    <section className="contactArea commonSection" ref={adminFunFactForm }>
        <div className="container">
            <div className="row">
                <div className="col-lg-8 col-lg-offset-2 col-sm-12 col-xs-12 text-center">
                        <div className="contactForm">
                            <h1>Post <span>Fun Fact</span></h1>
                            <form onSubmit={handleSubmit} id="" autoComplete="off">
                                <div className="adminContactDiv">
                                    <input className={`required ${errors.label && touched.label ? "border-danger": ""}`} type="text" placeholder="Label" name="label" value={values.label} onChange={handleChange} onBlur={handleBlur} disabled={funFactEdit || !funFactSend}/>

                                    <input className={`required ${errors.count && touched.count ? "border-danger": ""} me-0`} type="text" placeholder="Counter" name="count" value={values.count} onChange={handleChange} onBlur={handleBlur} disabled={!funFactEdit || funFactSend}/>
                                </div>

                                {errors.count && touched.count && errors.count !== "Required" ? <p className="text-danger">{errors.count}</p> : ""}

                                {funFactEdit ?
                                    <button disabled={isSubmitting} type="submit">{funFactEdit ? `${funFactUpdate ? "Updating..." : "Update"}` : `${funFactSend ? "Posting..." : "Post"}`}</button>
                                  : null
                                }
                            </form>
                        </div>
                </div>
            </div>
        </div>
    </section>
  )
}

export default memo(AdminFunFactsForm);