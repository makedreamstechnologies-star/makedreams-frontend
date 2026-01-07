import { useFormik } from 'formik';
import { useEffect, useRef, useState } from 'react'
import { postRepBlog, postSGBlogReply } from '../../../api/databaseApi/blogApi';
import { validationReplySchema } from '../../../schema';
import ReCAPTCHA from 'react-google-recaptcha';
import { useTimedAlert } from '../../../context/AlertProvider';

export default function RepBlogForm({ blogId, fetchComments, commentId, setIsReplying, replyTo, reply }) {

    const [sending, setSending] = useState(false);
    const recaptchaRef = useRef(null);
    const [captchaStatus, setCaptchaStatus] = useState(false);
    const [captchaToken, setCaptchaToken] = useState("");
    const { showAlert } = useTimedAlert();

    //Getting the Blog Details
    // const fetchComments = async()=>{
    //     try {
    //         const res = await getComBlog(blogId);
    //         setComments(res.data);
    //     } catch (error) {
    //         console.error("Error while fetching Blog data: ", error);
    //     }
    // }
    // useEffect(() => {
    //     fetchComments();
    // }, [blogId]);

    const handleOnChange = (token)=>{
        setCaptchaStatus(true);
        setCaptchaToken(token);
    };

    // For handling Form data
    const [initialValues, setInitialValues] = useState({
        replyBy: "",
        replierEmail: "",
        replyText: "",
        spam_detect: "",
        captcha_token: ""
    });

    useEffect(()=>{
        if (replyTo) {
            setInitialValues({
                replyBy: "",
                replierEmail: "",
                replyText: `${replyTo}, `,
                spam_detect: "",
                captcha_token: ""
            });
        } else {
            setInitialValues({
                replyBy: "",
                replierEmail: "",
                replyText: "",
                spam_detect: "",
                captcha_token: ""
            });
        }
    }, [replyTo]);

    const { values, errors, touched, handleChange, handleBlur, handleSubmit, isSubmitting } = useFormik({
        initialValues,
        validationSchema: validationReplySchema,
        enableReinitialize: true,
        onSubmit: async(values, action) => {
            if (captchaStatus) {
                values.captcha_token = captchaToken;
                setSending(true);
                try {
                    const response = await postRepBlog(blogId, commentId, values);
                    fetchComments();
                    setInitialValues({
                        replyBy: "",
                        replierEmail: "",
                        replyText: ""
                    });
                    action.resetForm();
                    // recaptchaRef.current.reset();
                    showAlert(response.data.message, "success");
                    try {
                        await postSGBlogReply(blogId, commentId);
                    } catch (error) {
                        console.error("Submission error: ", error);
                    }
                } catch (error) {
                    console.error("Submission error: ", error);
                    // recaptchaRef.current.reset();
                    const message =
                        error.response?.data?.error ||
                        error.message ||
                        "An unexpected error occurred";
                    showAlert(message, "danger");
                } finally {
                    setSending(false);
                    setIsReplying(false);
                }
                recaptchaRef.current.reset();
            } else {
                showAlert("Fill the Captcha", "danger");
            }
        }
    });

  return (
    <>
        <h1 ref={reply}>Leave a Reply</h1>
        <form onSubmit={handleSubmit}>
            <div className="commentDiv">
                <input className={`required ${errors.replyBy && touched.replyBy ? "border-danger": ""}`} type="text" placeholder="Full name" name="replyBy" value={values.replyBy} onChange={handleChange} onBlur={handleBlur}/>

                <input className={`required ${errors.replierEmail && touched.replierEmail ? "border-danger": ""}`} type="email" placeholder="Email address" name="replierEmail" value={values.replierEmail} onChange={handleChange} onBlur={handleBlur}/>
            </div>

            <input type="text" name="spam_detect" className="d-none" tabIndex="-1" autoComplete="off"/>

            <div className="clearfix"></div>
            <textarea className={`required ${errors.replyText && touched.replyText ? "border-danger": ""} mb-3`} placeholder="Reply" name="replyText" value={values.replyText} onChange={handleChange} onBlur={handleBlur}></textarea>

            <div className="reCaptcha-wrapper">
                <ReCAPTCHA
                    ref={recaptchaRef}
                    sitekey={import.meta.env.VITE_CAPTCHA_SITE_KEY}
                    onChange={handleOnChange}
                    className="reCaptcha"
                />
            </div>

            <button disabled={isSubmitting} type="submit">{ sending ? "Posting..." : "Leave a reply" }</button>
        </form>
    </>
  )
}
