import { useState } from 'react'
import { useFormik } from 'formik';
import { validateAdminResetPass } from '../../../schema';
import { resetAdminPass } from '../../../api/databaseApi/adminUserInfoApi';
import { useNavigate, useParams } from 'react-router-dom';
import { title } from '../../TitleFunction';
import { useTimedAlert } from '../../../context/AlertProvider';

export default function AdminResetPassword() {

    title("Reset Password | Makedreams Technologies");
    const params = useParams();
    const [showPassword, setShowPassword] = useState(false);
    const [showCPassword, setShowCPassword] = useState(false);
    const { showAlert } = useTimedAlert();

    const handleShowPass = ()=>{
        setShowPassword(prev => !prev)
    }

    const handleShowCPass = ()=>{
        setShowCPassword(prev => !prev)
    }

    const initialValues = {
        password: "",
        confirm_password: ""
    }

    const navigate = useNavigate();
    const {values, errors, handleChange, touched, handleSubmit, isSubmitting} = useFormik({
        initialValues,
        validationSchema: validateAdminResetPass,
        onSubmit: async(values, action)=>{
            try {
                const res = await resetAdminPass(params.token, values);
                showAlert("Password Updated", "success");
                navigate('/admin/login');
            } catch (error) {
                console.error("Submission error:", error);
                showAlert("Link expired.", "danger");
                window.close();
            }
            action.resetForm();
        }
    })

  return (
    <div className="loginDiv">
        <div className="customForm border">
            <div className="d-flex justify-content-center align-items-center">
                <img className="loginImg" src="/images/MAKEDREAMSlogo.webp" alt="Makedreams Logo" width="50" height="35"/>
                <h2 className="mb-3">Reset Password</h2>
            </div>
            <form action={handleSubmit} className="pt-5">
                <div className="form-group">
                    <label htmlFor="password">New Password: </label>
                    <div className="input-with-icon">
                        <input type={showPassword ? "text" : "password"} id="password" className={`form-control ${errors.password && touched.password ? "required" : ""}`} value={values.password} onChange={handleChange}/>
                        <i className={`icon-eye-outline ${showPassword ? "" : "slashed"}`} onClick={handleShowPass}></i>
                    </div>
                    {/* {errors.password && touched.password ? <p className="requiredText">Password must contain atleast 6 characters, at least 1 lower case letter, at least 1 upper case letter, at least 1 number, at least 1 special character</p> : null} */}
                    {errors.password && touched.password ? <p className="requiredText">{errors.password}</p> : null}
                </div>
                {/* <p className="requiredText">Password must contain atleast 6 characters, at least 1 lower case letter, at least 1 upper case letter, at least 1 number, at least 1 special character</p> */}
                <div className="form-group">
                    <label htmlFor="confirm_password">Confirm Password: </label>
                    <div className="input-with-icon">
                        <input type={showCPassword ? "text" : "password"} id="confirm_password" className={`form-control ${errors.confirm_password && touched.confirm_password ? "required" : ""}`} value={values.confirm_password} onChange={handleChange}/>
                        <i className={`icon-eye-outline ${showCPassword ? "" : "slashed"}`} onClick={handleShowCPass}></i>
                    </div>
                    {errors.confirm_password && touched.confirm_password ? <p className="requiredText">{errors.confirm_password}</p> : null}
                </div>
                <button disabled={isSubmitting} type="submit" className="btn-login">Verify</button>
            </form>
        </div>
    </div>
  )
}
