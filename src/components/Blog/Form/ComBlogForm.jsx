import { useFormik } from 'formik';
import { useRef, useState } from 'react'
import { postComBlog } from '../../../api/databaseApi/blogApi';
import { validationCommentSchema } from '../../../schema';
import ReCAPTCHA from 'react-google-recaptcha';
import { useTimedAlert } from '../../../context/AlertProvider';

export default function ComBlogForm({ blogId, fetchComments, reply }) {

    const [sending, setSending] = useState(false);
    const recaptchaRef = useRef(null);
    const [captchaStatus, setCaptchaStatus] = useState(false);
    const [captchaToken, setCaptchaToken] = useState("");
    const { showAlert } = useTimedAlert();

    const handleOnChange = (token)=>{
        setCaptchaStatus(true);
        setCaptchaToken(token);
    };

    // For handling Form data
    const initialValues = {
        commenterName: "",
        commentEmail: "",
        commentText: "",
        spam_detect: "",
        captcha_token: ""
    };

    const { values, errors, touched, handleChange, handleBlur, handleSubmit, isSubmitting } = useFormik({
        initialValues,
        validationSchema: validationCommentSchema,
        enableReinitialize: true,
        onSubmit: async(values, action) => {
            if (captchaStatus) {
                values.captcha_token = captchaToken
                setSending(true);
                try {
                    const response = await postComBlog(blogId, values);
                    fetchComments();
                    action.resetForm();
                    setCaptchaStatus(false);
                    // recaptchaRef.current.reset();
                    showAlert(response.data.message, "success");
                } catch (error) {
                    console.error("Submission error: ", error);
                    action.resetForm();
                    // recaptchaRef.current.reset();
                    const message =
                        error.response?.data?.error ||
                        error.message ||
                        "An unexpected error occurred";
                    showAlert(message, "danger");
                } finally {
                    setSending(false);
                }
                recaptchaRef.current.reset();
            } else {
                showAlert("Fill the Captcha", "danger");
            }
        }
    });

  return (
    <>
        <h1 ref={reply}>Leave a Comment</h1>
        <form onSubmit={handleSubmit}>
            <div className="commentDiv">
                <input className={`required ${errors.commenterName && touched.commenterName ? "border-danger": ""}`} type="text" placeholder="Full name" name="commenterName" value={values.commenterName} onChange={handleChange} onBlur={handleBlur}/>

                <input className={`required ${errors.commentEmail && touched.commentEmail ? "border-danger": ""}`} type="email" placeholder="Email address" name="commentEmail" value={values.commentEmail} onChange={handleChange} onBlur={handleBlur}/>
            </div>

            <input type="text" name="spam_detect" className="d-none" tabIndex="-1" autoComplete="off"/>

            <div className="clearfix"></div>
            <textarea className={`required ${errors.commentText && touched.commentText ? "border-danger": ""} mb-3`} placeholder="Comment" name="commentText" value={values.commentText} onChange={handleChange} onBlur={handleBlur}></textarea>

            <div className="reCaptcha-wrapper">
                <ReCAPTCHA
                    ref={recaptchaRef}
                    sitekey={import.meta.env.VITE_CAPTCHA_SITE_KEY}
                    onChange={handleOnChange}
                    className="reCaptcha"
                />
            </div>

            {errors.commenterName && touched.commenterName && errors.commenterName !== "Required" ? <p className="text-danger">{errors.commenterName}</p> : ""}
            {errors.commentEmail && touched.commentEmail && errors.commentEmail !== "Required" ? <p className="text-danger">{errors.commentEmail}</p> : ""}
            {errors.commentText && touched.commentText && errors.commentText !== "Required" ? <p className="text-danger">{errors.commentText}</p> : ""}

            <button disabled={isSubmitting} type="submit">{ sending ? "Posting..." : "Leave a comment" }</button>
        </form>
    </>
  )
}