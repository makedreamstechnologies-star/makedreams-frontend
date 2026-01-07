import { useFormik } from 'formik'
import { useRef, useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom';
import { validateAdminRegister } from '../../../schema';
import { registerAdmin } from '../../../api/databaseApi/adminUserInfoApi';
import { title } from '../../TitleFunction';
import ReCAPTCHA from 'react-google-recaptcha';
import { useTimedAlert } from '../../../context/AlertProvider';

export default function AdminRegister() {

    title("Admin Registration | Makedreams Technologies");
    const [secretKey, setSecretKey] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showCPassword, setShowCPassword] = useState(false);
    const { showAlert } = useTimedAlert();
    const recaptchaRef = useRef(null);

    const handleShowPass = ()=>{
        setShowPassword(prev => !prev)
    }

    const handleShowCPass = ()=>{
        setShowCPassword(prev => !prev)
    }

    const [captchaStatus, setCaptchaStatus] = useState(false);
    const [captchaToken, setCaptchaToken] = useState("");

    const handleOnChange = (token)=>{
        setCaptchaStatus(true);
        setCaptchaToken(token);
    }

    const initialValues = {
        sKey: "",
        fname: "",
        lname: "",
        email: "",
        password: "",
        confirm_password: "",
        spam_detect: "",
        captcha_token: ""
    }

    let navigate = useNavigate();
    const {values, errors, handleChange, touched, handleSubmit, isSubmitting} = useFormik({
        initialValues,
        validationSchema: validateAdminRegister,
        onSubmit: async(values, action)=>{
            if (captchaStatus) {
                values.captcha_token = captchaToken;
                try {
                    setSecretKey(false);
                    if (values.sKey === import.meta.env.VITE_SECRET_KEY) {
                        await registerAdmin(values);
                        showAlert("Registration Successful", "success");
                        navigate('/admin/login');
                        setSecretKey(false);
                        action.resetForm();
                    } else {
                        setSecretKey(true);
                    }
                } catch (error) {
                    if (error.response && error.response.status === 400) {
                        action.resetForm();
                        showAlert("Account Already Registered", "danger");
                    } else {
                        console.error("Submission error:", error);
                        showAlert("An error occurred while registering user.", "danger");
                    }
                }
                recaptchaRef.current.reset();
            } else {
                showAlert("Fill the Captcha", "danger");
            }
        }
    })

  return (
    <div className="loginDiv">
        <div className="customForm border">
            <div className="text-center mb-3">
                <img src="/images/MAKEDREAMS-logotype.webp" alt="Makedreams Logo" className="register-logo" width="250" height="55"/>
                <h2 className="login-title">Admin Registration</h2>
            </div>
            <form action={handleSubmit} className="pt-5">
                <div className="form-group">
                    <label htmlFor="sKey">Secret Key: </label>
                    <input type="password" id="sKey" className={`form-control ${errors.sKey && touched.sKey ? "required" : ""}`} value={values.sKey} onChange={handleChange}/>
                    {secretKey ? <p className="requiredText">Invaild Secret Key</p> : null}
                    {errors.sKey && touched.sKey ? <p className="requiredText">{errors.sKey}</p> : null}
                </div>
                <div className="form-group">
                    <label htmlFor="fname">First Name: </label>
                    <input type="text" id="fname" className={`form-control ${errors.fname && touched.fname ? "required" : ""}`} value={values.fname} onChange={handleChange}/>
                    {errors.fname && touched.fname ? <p className="requiredText">{errors.fname}</p> : null}
                </div>
                <div className="form-group">
                    <label htmlFor="lname">Last Name: </label>
                    <input type="text" id="lname" className={`form-control ${errors.lname && touched.lname ? "required" : ""}`} value={values.lname} onChange={handleChange}/>
                    {errors.lname && touched.lname ? <p className="requiredText">{errors.lname}</p> : null}
                </div>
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
                <div className="form-group">
                    <label htmlFor="confirm_password">Confirm Password: </label>
                    <div className="input-with-icon">
                        <input type={showCPassword ? "text" : "password"} id="confirm_password" className={`form-control ${errors.confirm_password && touched.confirm_password ? "required" : ""}`} value={values.confirm_password} onChange={handleChange}/>
                        <i className={`icon-eye-outline ${showCPassword ? "" : "slashed"}`} onClick={handleShowCPass}></i>
                    </div>
                    {errors.confirm_password && touched.confirm_password ? <p className="requiredText">{errors.confirm_password}</p> : null}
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

                <button disabled={isSubmitting} type="submit" className="btn-login mt-4">Register</button>
            </form>
            <div className="login-links">
                <NavLink to="/admin/login" className="">Already have an Account? Login</NavLink>
            </div>
        </div>
    </div>
  )
}