import { useEffect, useState } from 'react'
import { useFormik } from 'formik';
import { validateAdminForgotPass } from '../../../schema';
import { verifyAdminUser } from '../../../api/databaseApi/adminUserInfoApi';
import { NavLink } from 'react-router-dom';
import { title } from '../../TitleFunction';
import { useTimedAlert } from '../../../context/AlertProvider';

export default function AdminForgotPassword() {

    title("Forgot Password | Makedreams Technologies");

    const [cooldown, setCooldown] = useState(0);
    const [isSend, setIsSend] = useState(false);
    const { showAlert } = useTimedAlert();
    const initialValues = {
        email: "",
    };

    const {values, errors, handleChange, touched, handleSubmit, isSubmitting} = useFormik({
        initialValues,
        validationSchema: validateAdminForgotPass,
        onSubmit: async(values, action)=>{
            try {
                const res = await verifyAdminUser(values);
                setIsSend(true);
                setCooldown(30);
            } catch (error) {
                if (error.response && error.response.status === 400) {
                    showAlert(error.response.data.message, "danger");
                } if (error.response && error.response.status === 429) {
                    showAlert(error.response.data.message, "danger");
                } else {
                    console.error("Submission error:", error);
                    showAlert("An error occurred while sending email.", "danger");
                }
            }
            action.resetForm();
        }
    });

    useEffect(()=>{
        let timer;
        if (cooldown > 0) {
            timer = setInterval(()=>{
                setCooldown(prev => prev - 1);
            }, 1000);
        }
        return ()=> clearInterval(timer);
    }, [cooldown]);

  return (
    <div className="loginDiv">
        <div className="customForm border">
            <div className="d-flex justify-content-center align-items-center">
                <img className="loginImg" src="/images/MAKEDREAMSlogo.webp" alt="Makedreams Logo" width="50" height="35"/>
                <h2 className="mb-3">Forgot Password</h2>
            </div>
            {cooldown > 0 ? isSend &&
                <div className="alert alert-success mt-4 mb-0" role="alert">
                    Password Reset link sent to your registered email. Please check your inbox (and spam folder).
                </div>
              : null
            }
            <form action={handleSubmit} className="pt-5">
                <div className="form-group">
                    <label htmlFor="email">Email: </label>
                    <input type="email" id="email" className={`form-control ${errors.email && touched.email ? "required" : ""}`} value={values.email} onChange={handleChange}/>
                    {errors.email && touched.email ? <p className="requiredText">{errors.email}</p> : null}
                </div>
                <button disabled={isSubmitting || cooldown > 0} type="submit" className="btn-login">{cooldown > 0 ? `Wait ${cooldown}s` : "Verify"}</button>
            </form>
            <div className="login-links">
                <NavLink to="/admin/login">Remembered Password? Login</NavLink>
            </div>
        </div>
    </div>
  )
}