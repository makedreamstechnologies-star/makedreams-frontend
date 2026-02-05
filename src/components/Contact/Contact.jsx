import { useFormik } from 'formik';
import { useRef, useState } from 'react'
import { validationContactSchema } from '../../schema';
import { postContact, sendEmailOfMessage } from '../../api/databaseApi/contactApi';
// import { loadScript } from '../../utils/loadScript';
import Breadcrumb from '../Breadcrumb';
import FadeInUp from '../animations/FadeInUp';
import ReCAPTCHA from 'react-google-recaptcha';
import { useTimedAlert } from '../../context/AlertProvider';

export default function Contact() {

    const [sending, setSending] = useState(false);
    const recaptchaRef = useRef(null);
    const [captchaStatus, setCaptchaStatus] = useState(false);
    const [captchaToken, setCaptchaToken] = useState("");
    const { showAlert } = useTimedAlert();

    const handleOnChange = (token)=>{
        setCaptchaStatus(true);
        setCaptchaToken(token);
    };

    // useEffect(() => {
    //     const initMap = async () => {
    //         try {
    //         // await loadScript('http://maps.google.com/maps/api/js?sensor=true');
    //         await loadScript('https://maps.googleapis.com/maps/api/js');
    //         await loadScript('/js/gmaps.js');
    //             if (window.GMaps && document.getElementById("map")) {
    //                 const map = new window.GMaps({
    //                 el: '#map',
    //                 lat: 19.953881484666518,
    //                 lng: 73.76669603803072,
    //                 scrollwheel: false,
    //                 zoom: 21,
    //                 // zoom: 18,
    //                 zoomControl: false,
    //                 panControl: false,
    //                 streetViewControl: false,
    //                 mapTypeControl: false,
    //                 overviewMapControl: false,
    //                 clickable: false
    //                 });
    //             }
    //         } catch (err) {
    //         console.error("Error loading map scripts:", err);
    //         }
    //     };
    //     initMap();
    // }, []);

    // const scripts = [
    //     'https://maps.googleapis.com/maps/api/js',
    //     '/js/gmaps.js',
    //     '/js/theme.js'
    // ];

    // useEffect(() => {
    //     loadScripts(scripts)
    //       .catch(console.error);
    //     return () => {
    //       unloadScripts();
    //     };
    // }, []);

    // For handling Form data
    const initialValues = {
        full_name: "",
        email_address: "",
        message: "",
        spam_detect: "",
        captcha_token: ""
    };

    const { values, errors, touched, handleChange, handleBlur, handleSubmit, isSubmitting } = useFormik({
        initialValues,
        validationSchema: validationContactSchema,
        onSubmit: async(values, action) => {
            if (captchaStatus) {
                values.captcha_token = captchaToken;
                setSending(true);
                try {
                    const response = await postContact(values);
                    if (response.status === 201) {
                        await sendEmailOfMessage(values);
                    }
                    // action.resetForm();
                    showAlert(response.data.message, "success");
                } catch (error) {
                    console.error("Submission error: ", error);
                    const message =
                        error.response?.data?.error ||
                        error.message ||
                        "An unexpected error occurred";
                    showAlert(message, "danger");
                } finally {
                    setSending(false);
                    action.resetForm();
                }
                recaptchaRef.current.reset();
            } else {
                showAlert("Fill the Captcha", "danger");
            }
            // action.resetForm();
        }
    });

  return (
    <>
        <Breadcrumb title="Contact us" sub2="contact"/>
        {/* Map Section */}
        <section className="mapArea">
            <div id="map">
                <iframe
                    width="100%"
                    height="100%"
                    // style="border:0"
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                    // src="https://www.google.com/maps?q=19.95388306082012,73.76670643528225&z=20&output=embed">
                    src={`https://www.google.com/maps?q=${import.meta.env.VITE_LATITUDE_LONGITUDE}&z=20&output=embed`}/>
                    {/* src="https://www.google.com/maps?q=19.953884697503334,73.76669364723887&z=20&output=embed"> */}
                    {/* // src="https://www.google.com/maps?q=19.953881484666518,73.76669603803072&z=21&output=embed">
                    src="https://www.google.com/maps?q=19.953882302537018,73.76669672216849&z=21&output=embed"> */}
            </div>
        </section>
        {/* Contact Section */}
        <section className="contactArea commonSection">
            <div className="container">
                <div className="row">
                    <div className="col-lg-8 col-lg-offset-2 col-sm-12 col-xs-12 text-center">
                        <FadeInUp>
                            <div className="contactForm">
                                <h1>Contact <span>Form</span></h1>
                                <form onSubmit={handleSubmit} id="unContactForm">
                                    <div className="contactDiv">
                                        <input className={`required ${errors.full_name && touched.full_name ? "border-danger": ""}`} type="text" placeholder="Full name" name="full_name" value={values.full_name} onChange={handleChange} onBlur={handleBlur}/>

                                        <input className={`required ${errors.email_address && touched.email_address ? "border-danger": ""}`} type="email" placeholder="Email address" id="contact_email" name="email_address" value={values.email_address} onChange={handleChange} onBlur={handleBlur}/>
                                    </div>

                                    <input type="text" name="spam_detect" className="d-none" tabIndex="-1" autoComplete="off"/>

                                    <div className="clearfix"></div>
                                    <textarea className={`required ${errors.message && touched.message ? "border-danger": ""} mb-3`} placeholder="Message" name="message" value={values.message} onChange={handleChange} onBlur={handleBlur}></textarea>
                                    <div className="d-flex justify-content-center">
                                        <div className="reCaptcha-wrapper">
                                            <ReCAPTCHA
                                                ref={recaptchaRef}
                                                sitekey={import.meta.env.VITE_CAPTCHA_SITE_KEY}
                                                onChange={handleOnChange}
                                                className="reCaptcha"
                                                />
                                        </div>
                                    </div>

                                    {errors.full_name && touched.full_name && errors.full_name !== "Required" ? <p className="text-danger">{errors.full_name}</p> : ""}
                                    {errors.email_address && touched.email_address && errors.email_address !== "Required" ? <p className="text-danger">{errors.email_address}</p> : ""}
                                    {errors.message && touched.message && errors.message !== "Required" ? <p className="text-danger">{errors.message}</p> : ""}

                                    <button disabled={isSubmitting} type="submit" id="unConSubmit">{ sending ? "Sending..." : "Send" }</button>
                                </form>
                            </div>
                        </FadeInUp>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}