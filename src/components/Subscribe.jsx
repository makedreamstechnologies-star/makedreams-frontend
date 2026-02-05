import { useFormik } from 'formik';
import { useEffect, useState } from 'react'
import { validationSubscribeSchema } from '../schema';
import { postSendGridAddSubs, postSendGridSubs } from '../api/databaseApi/subscribeApi';
import { useTimedAlert } from '../context/AlertProvider';

export default function Subscribe() {

    const [submitted, setSubmitted] = useState(false);
    const [sending, setSending] = useState(false);
    const [alreadySub, setAlreadySub] = useState(false);
    const { showAlert } = useTimedAlert();
    const [isMobile, setIsMobile] = useState(window.innerWidth <= 767);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth <= 767);
        };

        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const initialValues = {
        sub_email: ""
    }

    useEffect(()=>{
        if (alreadySub) {
            setTimeout(()=>{
                setAlreadySub(false);
            }, 3000)
        }
    }, [alreadySub]);

    const { values, errors, touched, handleChange, handleBlur, handleSubmit, isSubmitting } = useFormik({
        initialValues,
        validationSchema: validationSubscribeSchema,
        onSubmit: async(values, action) => {
            setAlreadySub(false);
            setSubmitted(false);
            try {
                setSending(true);
                const response = await postSendGridAddSubs(values);
                // const response = await postSendGridAddSubs(values).finally(()=>setSending(false));
                setSubmitted(true);
                if (response.status === 200) {
                    await postSendGridSubs(values);
                }
                // if (response.status === 400) {
                //     setSubmitted(false);
                // }
            } catch (error) {
                if (error.response && error.response.status === 400) {
                    setAlreadySub(true);
                } else {
                    console.error("Error subscribing:", error);
                    showAlert("An error occurred while Subscribing to our Newsletter.", "danger");
                }
            }
            action.resetForm();
            setSending(false);
        }
    });

  return (
    // <section className="subscribeArea">
    //     <div className="container">
    <div className="row">
        <div className="col-lg-12 col-sm-12 col-xs-12">
            <div className="subsForm">
                <h1>Sign up to <span>our newsletter</span></h1>
                <div className={isMobile ? "d-flex justify-content-center" : ""}>
                    <form onSubmit={handleSubmit}>
                        <input type="email" name="sub_email" id="subs_email" aria-label="Enter Email" className={`${errors.sub_email && touched.sub_email && errors.sub_email !== "Required" ? "border-danger" : ""}`} placeholder={submitted ? "Successfully Done!" : alreadySub ? "Already Subscribed to the Newsletter" : ""} value={values.sub_email} onChange={handleChange} onBlur={handleBlur}/>
                        <button disabled={isSubmitting} type="submit" aria-label="Submit button"><i className={sending ? "fa fa-spinner fa-spin" : "icon-pen2"}></i></button>
                    </form>
                </div>
                {errors.sub_email && touched.sub_email && errors.sub_email !== "Required" ? <p className="text-danger">{errors.sub_email}</p> : ""}
            </div>
        </div>
    </div>
    //     </div>
    // </section>
  )
}