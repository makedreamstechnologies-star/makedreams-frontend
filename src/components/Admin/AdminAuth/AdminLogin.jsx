import { useFormik } from 'formik'
import { useRef, useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom';
import { validateAdminLogin } from '../../../schema';
import { loginAdmin } from '../../../api/databaseApi/adminUserInfoApi';
import { title } from '../../TitleFunction';
import ReCAPTCHA from 'react-google-recaptcha';
import { useTimedAlert } from '../../../context/AlertProvider';

export default function AdminLogin() {

    title("Admin Login | Makedreams Technologies");
    const [showPassword, setShowPassword] = useState(false);
    const recaptchaRef = useRef(null);
    const [captchaStatus, setCaptchaStatus] = useState(false);
    const [captchaToken, setCaptchaToken] = useState("");
    const { showAlert } = useTimedAlert();

    const handleShowPass = ()=>{
        setShowPassword(prev => !prev);
    }

    const handleOnChange = (token)=>{
        setCaptchaStatus(true);
        setCaptchaToken(token);
    }

    const initialValues = {
        email: "",
        password: "",
        spam_detect: "",
        captcha_token: ""
    }

    let navigate = useNavigate();
    const {values, errors, handleChange, touched, handleSubmit, isSubmitting} = useFormik({
        initialValues,
        validationSchema: validateAdminLogin,
        onSubmit: async(values, action)=>{
            if (captchaStatus) {
                values.captcha_token = captchaToken;
                try {
                    await loginAdmin(values);
                    recaptchaRef.current.reset();
                    navigate('/admin');
                } catch (error) {
                    recaptchaRef.current.reset();
                    if (error.response && error.response.status === 400) {
                        showAlert("Invalid Credentials", "danger");
                    } else {
                        console.error("Submission error:", error);
                        showAlert("An error occurred while logging in", "danger");
                    }
                }
            } else {
                showAlert("Fill the Captcha", "danger");
            }
            action.resetForm();
        }
    })

  return (
    <div className="loginDiv">
        <div className="customForm border">
            <div className="text-center mb-3">
                <img src="/images/MAKEDREAMS-logotype.webp" alt="Makedreams Logo" className="login-logo" width="180" height="39"/>
                <h2 className="login-title">Admin Login</h2>
            </div>
            <form action={handleSubmit} className="pt-5">
                <div className="form-group">
                    <label htmlFor="email">Email: </label>
                    <input type="email" id="email" className={`form-control ${errors.email && touched.email ? "required" : ""}`} value={values.email} onChange={handleChange}/>
                    {errors.email && touched.email ? <p className="requiredText">{errors.email}</p> : null}
                </div>
                <div className="form-group">
                    <label htmlFor="password">Password: </label>
                    <div className="input-with-icon">
                        <input type={showPassword ? "text" : "password"} id="password" className={`form-control ${errors.password && touched.password ? "required" : ""}`} value={values.password} onChange={handleChange}/>
                        <i className={`icon-eye-outline ${showPassword ? "" : "slashed"}`} onClick={handleShowPass}></i>
                    </div>
                    {errors.password && touched.password ? <p className="requiredText">{errors.password}</p> : null}
                </div>

                <input type="text" name="spam_detect" className="d-none" tabIndex="-1" autoComplete="off"/>

                <div className="reCaptcha-wrapper">
                    <ReCAPTCHA
                        ref={recaptchaRef}
                        sitekey={import.meta.env.VITE_CAPTCHA_SITE_KEY}
                        onChange={handleOnChange}
                        className="reCaptcha d-flex justify-content-center"
                    />
                </div>
                <button disabled={isSubmitting} type="submit" className="btn-login mt-4">Log In</button>
            </form>
            <div className="login-links">
                <NavLink to="/admin/forgot-password">Forgot Password?</NavLink>
                <span> | </span>
                <NavLink to="/admin/register">New? Register</NavLink>
            </div>
        </div>
    </div>
  )
}