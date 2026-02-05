import { useFormik } from 'formik'
import React, { useEffect, useRef, useState } from 'react'
import { postAppl } from '../../api/databaseApi/applicationApi';
import { getJob } from '../../api/databaseApi/jobApi';
import { validationApplicateSchema } from '../../schema'
import Breadcrumb from '../Breadcrumb';
import FadeInUp from '../animations/FadeInUp';
import Loader2 from '../Loader/Loader2';
import { useTimedAlert } from '../../context/AlertProvider';

export default function Careers() {

    const [jobLoading, setJobLoading] = useState(true);
    const [job, setJob] = useState([]);
    const [sending, setSending] = useState(false);
    const [readMore, setReadMore] = useState({});
    const { showAlert } = useTimedAlert();
    const jobCardRefs = useRef({});

    const fetchJob = async()=> {
        const res = await getJob().finally(()=>setJobLoading(false));
        setJob(res.data);
    }
    useEffect(() => {
        fetchJob();
    }, []);

    let isSingleJob = job && Object.keys(job).length === 1;
    const fieldList = [];

    const handleApply = (position)=>{
        setInitialValues({
            full_name: initialValues.full_name,
            email_address: initialValues.email_address,
            phone_number: initialValues.phone_number,
            it_related : initialValues.it_related,
            position,
            resume: initialValues.resume
        })
        scrollToSection(jobOpenings);
    };

    // For Scrolling directly to Apply Form
    const jobOpenings = useRef(null);
    const scrollToSection = (ref)=>{
        // window.scrollTo({
        //     top: ref.current.offsetTop,
        //     behavior: 'smooth'
        // })
        const element = ref.current;
        if (element) {
            const yOffset = window.innerWidth < 991 ? -100 : -90;
            const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
            window.scrollTo({ top: y, behavior: "smooth" });
        }
    };

    const handleReadMore = (index)=>{
        // setReadMore(prev => ({...prev, [index]: !prev[index]}));
        setReadMore(prev => {
            const isClosing = prev[index];
            if (isClosing) {
                jobCardRefs.current[index]?.scrollIntoView({
                    behavior: "instant",
                    block: "start"
                });
            }
            return { ...prev, [index]: !prev[index] };
        });
    };

    const truncateText = (html, limit) => {
        const text = html.replace(/<[^>]+>/g, "");
        return text.length > limit ? text.substring(0, limit) + "..." : text;
    };

    // For handling Form data
    const [initialValues, setInitialValues] = useState({
        full_name: "",
        email_address: "",
        phone_number: "",
        it_related: false,
        position: "",
        resume: ""
    });

    const { values, errors, touched, handleChange, handleBlur, handleSubmit, isSubmitting, setFieldValue } = useFormik({
        initialValues,
        validationSchema: validationApplicateSchema,
        enableReinitialize: true,
        onSubmit: async(values, action) => {
            setSending(true);
            try {
                const formData = new FormData();
                for (const key in values) {
                    formData.append(key, values[key]);
                }

                // for (let [key, value] of formData.entries()) {
                //     console.log(`${key}:`, value);
                // }

                const res = await postAppl(formData).finally(()=>setSending(false));
                action.resetForm();
                showAlert(res.data.message, "success");
            } catch (error) {
                const message =
                    error.response?.data?.error ||
                    error.message ||
                    "An unexpected error occurred";
                showAlert(message, "danger");
                action.resetForm();
            }
            setInitialValues({
                full_name: "",
                email_address: "",
                phone_number: "",
                it_related: false,
                position: "",
                resume: "" 
            })
        }
    });

  return (
    <>
        <Breadcrumb title="Careers" sub2="Careers"/>
        { jobLoading ?
            <Loader2/>
          : job && job.length !== 0 ?
            <>
                <section className="blogSidebarArea commonSection">
                    <div className="container">
                        <FadeInUp delay={0.35}>
                            <div className="singleTesti text-center jobHeading">
                                <h2>Apply</h2>
                            </div>
                        </FadeInUp>
                        <div className="row">
                            <div className={isSingleJob ? "infoBlockSingle" : "infoBlock"}>
                                { job && job.map((curJob, index)=>{
                                    return(
                                        <React.Fragment key={index}>
                                            <FadeInUp delay={0.4 + (index % 2) * 0.1} className="singleEvents infoBlockDetails">
                                                <div className="eventDetJob" ref={(el) => (jobCardRefs.current[index] = el)}>
                                                    <h3>{curJob.title}</h3>
                                                    <div className="memberMeta apply">
                                                        <li><i className="icon-user3"></i><span>Position:</span>{curJob.title}</li>
                                                        <li><i className="icon-clock4"></i><span>Experience:</span>{curJob.experience}</li>
                                                        <li><i className="icon-graduate"></i><span>Qualification:</span>{curJob.qualification}</li>
                                                        <div className="folioItemDesc pb-3">
                                                            {readMore[index] || curJob.description.length <= 490 ?
                                                                curJob.description[0] === "<" ?
                                                                    <div dangerouslySetInnerHTML={{ __html: curJob.description }} /> 
                                                                    :
                                                                    <p>{curJob.description}</p>
                                                                :
                                                                curJob.description[0] === "<" ?
                                                                    <p>{truncateText(curJob.description, 490)}</p>
                                                                    :
                                                                    <p>{curJob.description.substring(0, 490)}...</p>
                                                            }
                                                        </div>
                                                        {curJob.description.length > 490 ?
                                                            <p onClick={()=>handleReadMore(index)} className="read-more pb-3 stick-bottom">{readMore[index] ? "Read Less" : "Read More"}</p>
                                                          : null
                                                        }
                                                    </div>
                                                    <div className="apply">
                                                        <button onClick={()=>handleApply(curJob.position)}>Apply</button>
                                                    </div>
                                                </div>
                                            </FadeInUp>
                                        </React.Fragment>
                                    )
                                })}
                            </div>
                        </div>
                    </div>
                    {/* <section className="contactArea commonSection"> */}
                    <div className="container pt-5">
                        <div className="row">
                            <div className="col-lg-8 col-lg-offset-2 col-sm-12 col-xs-12 text-center">
                                <FadeInUp delay={0.7}>
                                    <div className="contactForm">
                                        <h1 ref={jobOpenings}>Apply <span>Now</span></h1>
                                        <form onSubmit={handleSubmit} className="jobOpening_form" encType="multipart/form-data">
                                            <input className={`required ${errors.full_name && touched.full_name ? "border-danger": ""} m-0`} type="text" placeholder="Full name" name="full_name" value={values.full_name} onChange={handleChange} onBlur={handleBlur}/>
                                            {errors.full_name && touched.full_name && errors.full_name !== "Required" ? <p className="text-danger admin-form-error">{errors.full_name}</p> : ""}

                                            <input className={`required ${errors.email_address && touched.email_address ? "border-danger": ""}`} type="email" placeholder="Email address" id="contact_email" name="email_address" value={values.email_address} onChange={handleChange} onBlur={handleBlur}/>

                                            {errors.email_address && touched.email_address && errors.email_address !== "Required" ? <p className="text-danger admin-form-error">{errors.email_address}</p> : null}

                                            <input className={`required ${errors.phone_number && touched.phone_number ? "border-danger": ""} m-0`} type="text" placeholder="Phone Number" name="phone_number" value={values.phone_number} onChange={handleChange} onBlur={handleBlur}/>
                                            {errors.phone_number && touched.phone_number && errors.phone_number !== "Required" ? <p className="text-danger admin-form-error">{errors.phone_number}</p> : ""}

                                            <label className={`required ${errors.it_related && touched.it_related ? "border-danger": ""} custom_label2 m-0`} htmlFor="it_related">
                                                Is your field of study or experience related to Computer Science or a similar technical field?
                                                <input className="m-auto me-2 ms-3" type="checkbox" name="it_related" checked={values.it_related} onChange={handleChange} onBlur={handleBlur} id="it_related"/>
                                            </label>

                                            {/* <input className={`required ${errors.it_related && touched.it_related ? "border-danger": ""} m-0`} type="text" placeholder="Phone Number" name="it_related" value={values.it_related} onChange={handleChange} onBlur={handleBlur}/> */}

                                            {/* <select className={`required ${errors.it_related && touched.it_related ? "border-danger": ""} mb-3 select_form`} type="text" id="category" name="category" value={values.it_related} onChange={handleChange} onBlur={handleBlur}>
                                                <option value="" disabled>-- Select Your Field--</option>
                                                { it_fieldList && it_fieldList.map((curFieldItem, index)=>{
                                                        return(
                                                            <option key={index} value={curFieldItem.key} className="admin-option">{curFieldItem.label}</option>
                                                        )
                                                    })
                                                }
                                            </select> */}

                                            <select className={`required ${errors.position && touched.position ? "border-danger": ""} select_form m-0`} type="text" id="position" name="position" value={values.position} onChange={handleChange} onBlur={handleBlur}>
                                                <option value="" disabled>-- Select Position--</option>
                                                {
                                                    job && job.map((job, index)=>{
                                                        return(
                                                            <option key={index} value={job.position} className="admin-option">{job.position}</option>
                                                        )
                                                    })
                                                }
                                            </select>

                                            <label className={`required ${errors.resume && touched.resume ? "border-danger": ""} custom_file_upload m-0`}>
                                                <input className={`required ${errors.resume && touched.resume ? "border-danger": ""}`} type= "file" accept=".pdf" id="resume" name="resume" onClick={(event)=> event.target.value = null} onChange={(event)=>{ setFieldValue("resume", event.currentTarget.files[0]);}} onBlur={handleBlur} hidden/>
                                                { values.resume ? values.resume.name : "Upload Resume" }
                                            </label>

                                            {errors.resume && touched.resume && errors.resume !== "Required" ? <p className="text-danger admin-form-error">{errors.resume}</p> : ""}

                                            <p className="text-dark" style={{maxWidth: "340px"}}>Instructions:- Size of the resume must be under 200KB</p>

                                            <button disabled={isSubmitting} type="submit">{ sending ? "Submitting..." : "Submit" }</button>
                                        </form>
                                    </div>
                                </FadeInUp>
                            </div>
                        </div>
                    </div>
                </section>
            </>
          :
            <section className="blogSidebarArea commonSection">
                <FadeInUp delay={0.4}>
                    <div className="singleTesti text-center">
                        <h2>Coming <span>Soon</span></h2>
                    </div>
                </FadeInUp>
            </section>
        }
    </>
  )
}