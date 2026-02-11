import { useFormik } from 'formik';
import { memo, useEffect, useRef, useState } from 'react'
import { validationAdminPortSchema } from '../../../schema';
import { useConfirmAlert } from '../../../context/ConfirmProvider';
import useScrollToRef from '../../../hooks/useScrollToRef';
import useAutoResizeTextarea from '../../../hooks/useAutoResizeTextarea';

const AdminPortfolioForm = ({ adminPortForm, showForm, toggleForm, portEdit, setPortEdit, portUpdating, setPortUpdating, portSending, setPortSending, addPortData, updatePortData, updateData, setUpdateData, serviceList }) => {

    const { confirm } = useConfirmAlert();
    const [clicked, setClicked] = useState(false);
    const dropdownRef = useRef(null);
    const textareaRef = useRef(null);
    const formTop = useRef(null);

    const scrollToTop = useScrollToRef(formTop);

    // Close on outside click
    useEffect(() => {
        function handleClickOutside(event) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setClicked(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
        document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    useEffect(()=>{
        updateData && setInitialValues({
            id : updateData._id || "",
            service : updateData.service ? updateData.service.map(t => t.key) : [],
            title : updateData.title || "",
            url: updateData.url || "",
            summary : updateData.summary || "",
            description : updateData.description || "",
            logo : updateData.logoData ? {
                name: updateData.logoData.filename, 
                path: updateData.logoData.path,
                url: updateData.logoData.url,
            } : "",
            singleImage : updateData.singleImageData ? {
                name: updateData.singleImageData.filename, 
                path: updateData.singleImageData.path,
                url: updateData.singleImageData.url,
            } : "",
            multipleImages : updateData.multipleImagesData ? updateData.multipleImagesData.map((curImg, index)=>({
                name: curImg.filename,
                path: curImg.path,
                url: curImg.url,
            })) : []
        })
    },[updateData]);

    // For handling Form data
    const [initialValues, setInitialValues] = useState({
        id: "",
        service: [],
        title: "",
        url: "",
        summary: "",
        description: "",
        logo: "",
        singleImage: "",
        multipleImages: []
    });

    // For displaying the services list   
    const selectedServicesText = () => {
        if (!values.service || values.service.length === 0) return "-- Select Service --";

        const selectedLabels = serviceList
            .filter(s => values.service.includes(s.key))
            .map(s => s.label);

        return selectedLabels.join(", ");
    };

    const handleDropdown = () => {
        setClicked(prev => !prev);
    };

    const resetAll = () => {
        setPortEdit(false);
        setUpdateData({});
    };

    const handleCancelUpdate = async()=>{
        const confirmed = await confirm("Are you sure you want to cancel your update?");
        if (confirmed) {
            resetAll();
            scrollToTop();
        }
    };

    const { values, errors, touched, handleChange, handleBlur, handleSubmit, isSubmitting, setFieldValue } = useFormik({
        initialValues,
        validationSchema: validationAdminPortSchema,
        enableReinitialize: true,
        onSubmit: (values, action) => {
            const selectedServices = values.service.map(key => {
                const found = serviceList.find(t => t.key === key);
                return found ? { key: found.key, label: found.label, _id: found._id } : null;
            }).filter(Boolean);

            const formData = new FormData();
            for (const key in values) {
                if (key === "service") {
                    formData.append("service", JSON.stringify(selectedServices));
                } else if (key === "multipleImages") {
                    for (let i = 0; i < values.multipleImages.length; i++) {
                        formData.append("multipleImages", values.multipleImages[i]);
                    }
                    formData.append("multipleImages", values.multipleImages);
                } else {
                    formData.append(key, values[key]);
                }
            }
            if (portEdit) {
                setPortUpdating(true);
                updatePortData(formData);
            } else{
                setPortSending(true);
                addPortData(formData);
            }
            action.resetForm();
            scrollToTop();
        }
    });

    useAutoResizeTextarea(textareaRef, values.description);

  return (
    <>
        <div className="sub-container text-center" ref={adminPortForm}>
            <button type="submit" className="add-button" onClick={toggleForm}>{showForm ? "Remove Form" : "Add Project"}</button>
        </div>
        {showForm &&
            <div className="sub-container">
                <div className="row">
                    <div className="col-lg-8 col-lg-offset-2 col-sm-12 col-xs-12 text-center">
                        <div className="contactForm">
                            <h1 ref={formTop}>{portEdit ? "Update" : "Add"} <span>Project</span></h1>
                            {/* <form className="d-flex justify-content-center flex-wrap" onSubmit={handleSubmit} id="" autoComplete="on"> */}
                            <form onSubmit={handleSubmit} id="" autoComplete="on">
                                <div className="adminContactDiv">
                                    <div className="dropdown-wrapper mb-3" ref={dropdownRef}>
                                        <label className={`required ${errors.service && touched.service ? "border-danger": ""} custom_label`} onClick={handleDropdown}>{selectedServicesText()}</label>
                                        <ul className={`dropdown-list ${clicked ? "" : "d-none"}`}>
                                            { serviceList && serviceList.map((curSItem, index)=>{
                                                return(
                                                    <li className="custom_checkbox" key={index}>
                                                        <input type="checkbox" id={curSItem.key} name="service" value={values.service} checked={values.service.includes(curSItem.key)}
                                                            onChange={(e) => {
                                                                const isChecked = e.target.checked;
                                                                const updated = isChecked
                                                                ? [...values.service, curSItem.key]
                                                                : values.service.filter((val) => val !== curSItem.key);
                                                                setFieldValue('service', updated);
                                                            }}
                                                            autoComplete="off"
                                                        />
                                                        <label htmlFor={curSItem.key}>{curSItem.label}</label>
                                                    </li>
                                                )
                                            })}
                                        </ul>
                                    </div>

                                    <input className={`required ${errors.title && touched.title ? "border-danger": ""} me-0 mb-3`} type="text" placeholder="Title" name="title" value={values.title} onChange={handleChange} onBlur={handleBlur} autoComplete="off"/>
                                </div>
                                <div className="adminContactDiv">
                                    <input className={`required ${errors.url && touched.url ? "border-danger": ""} mb-3`} type="text" placeholder="Project url" name="url" value={values.url} onChange={handleChange} onBlur={handleBlur} autoComplete="url"/>

                                    <label className={`required ${errors.logo && touched.logo ? "border-danger": ""} custom_file_upload me-0 mb-3`}>
                                        <input className={`required ${errors.logo && touched.logo ? "border-danger": ""}`} type= "file" accept=".jpg, .jpeg, .png, .webp" id="logo" name="logo" onClick={(event)=> event.target.value = null} onChange={(event)=>{ setFieldValue("logo", event.currentTarget.files[0])}} onBlur={handleBlur} autoComplete="off" hidden/>
                                        { values.logo ? values.logo.name : "Upload Logo" }
                                    </label>
                                </div>
                                <div className="adminContactDiv">
                                    <label className={`required ${errors.singleImage && touched.singleImage ? "border-danger": ""} custom_file_upload mb-3`}>
                                        <input className={`required ${errors.singleImage && touched.singleImage ? "border-danger": ""}`} type= "file" accept=".jpg, .jpeg, .png, .webp" id="singleImage" name="singleImage" onClick={(event)=> event.target.value = null} onChange={(event)=>{ setFieldValue("singleImage", event.currentTarget.files[0])}} onBlur={handleBlur} autoComplete="off" hidden/>
                                        { values.singleImage ? values.singleImage.name : "Upload Image" }
                                    </label>



                                    <label className={`required ${errors.multipleImages && touched.multipleImages ? "border-danger": ""} custom_file_upload me-0 mb-3`}>
                                        <input className={`required ${errors.multipleImages && touched.multipleImages ? "border-danger": ""}`} type= "file" accept=".jpg, .jpeg, .png, .webp" multiple id="multipleImages" name="multipleImages" onClick={(event)=> event.target.value = null} 
                                        onChange={(event)=>{const files = Array.from(event.currentTarget.files);
                                            setFieldValue("multipleImages", files);}} onBlur={handleBlur} hidden/>
                                        {values.multipleImages?.length ? `${values.multipleImages.length} image(s) selected` : "Upload Images"}
                                    </label>

                                    {/* <label className={`required ${errors.multipleImages && touched.multipleImages ? "border-danger": ""} custom_file_upload me-0 mb-3`}>
                                        <input className={`required ${errors.multipleImages && touched.multipleImages ? "border-danger": ""}`} type= "file" accept=".jpg, .jpeg, .png, .webp" multiple id="multipleImages" name="multipleImages" onClick={(event)=> event.target.value = null} onChange={(event)=>{ setFieldValue("multipleImages", event.currentTarget.files)}} onBlur={handleBlur} autoComplete="off" hidden/>
                                        {values.multipleImages?.length ? `${values.multipleImages.length} image(s) selected` : "Upload Images"}
                                    </label> */}
                                </div>

                                <input className={`required ${errors.summary && touched.summary ? "border-danger": ""} w-100 me-0 mb-3`} type="text" placeholder="Summary" name="summary" value={values.summary} onChange={handleChange} onBlur={handleBlur} autoComplete="off"/>

                                <textarea ref={textareaRef} className={`required ${errors.description && touched.description ? "border-danger": ""} m-0`} placeholder="Description" name="description" value={values.description} onChange={handleChange} onBlur={handleBlur} autoComplete="off"/>

                                <p className="text-dark">Instructions:- Use p, ul, li HTML tags in the description for better styling.</p>

                                {errors.title && touched.title && errors.title !== "Required" ? <p className="text-danger">{errors.title}</p> : ""}
                                {errors.summary && touched.summary && errors.summary !== "Required" ? <p className="text-danger">{errors.summary}</p> : ""}
                                {errors.logo && touched.logo && errors.logo !== "Required" ? <p className="mb-4 text-danger w-100">{errors.logo}</p> : ""}
                                {errors.singleImage && touched.singleImage && errors.singleImage !== "Required" ? <p className="mb-4 text-danger w-100">{errors.singleImage}</p> : ""}
                                {errors.multipleImages && touched.multipleImages && errors.multipleImages !== "Required" ? <p className="mb-4 text-danger w-100">{errors.multipleImages}</p> : ""}

                                <div className="submitButton">
                                    <button disabled={isSubmitting} type="submit">{portEdit ? `${portUpdating ? "Updating..." : "Update"}` : `${portSending ? "Submitting..." : "Submit"}`}</button>
                                    {portEdit && <button type="button" onClick={handleCancelUpdate}>Cancel</button>}
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        }
    </>
  )
}

export default memo(AdminPortfolioForm);