import { useFormik } from 'formik';
import { memo, useEffect, useRef, useState } from 'react'
import { validationAdminPortSchema } from '../../../schema';

const AdminPortfolioForm = ({ adminPortForm, portEdit, portUpdating, setPortUpdating, portSending, setPortSending, addPortData, updatePortData, updateData, serviceList }) => {

    useEffect(()=>{
        updateData && setInitialValues({
            id : updateData._id || "",
            service : updateData.service ? updateData.service.map(t => t.key) : [],
            title : updateData.title || "",
            url: updateData.url || "",
            summary : updateData.summary || "",
            description : updateData.description || "",
            logo : updateData.logoData && updateData.logoData.url ? {
                name: updateData.logoData.filename || "", 
                url: updateData.logoData.url 
            } : "",
            singleImage : updateData.singleImageData && updateData.singleImageData.url ? {
                name: updateData.singleImageData.filename || "", 
                url: updateData.singleImageData.url 
            } : "",
            multipleImages : updateData.multipleImagesData ? updateData.multipleImagesData.map((curImg, index)=>({
                name: curImg?.filename || "",
                url: updateData._id ? curImg.url : ""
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

    const [clicked, setClicked] = useState(false);

    const dropdownRef = useRef(null);

    const handleDropdown = () => {
        setClicked(prev => !prev);
    };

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

    const selectedServicesText = () => {
        if (!values.service || values.service.length === 0) return "-- Select Service --";

        const selectedLabels = serviceList
            .filter(s => values.service.includes(s.key))
            .map(s => s.label);

        return selectedLabels.join(", ");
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
        }
    });

  return (
    <section className="contactArea commonSection" ref={adminPortForm}>
        <div className="container">
            <div className="row">
                <div className="col-lg-8 col-lg-offset-2 col-sm-12 col-xs-12 text-center">
                    <div className="contactForm">
                        <h1>Post <span>Project</span></h1>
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
                                    <input className={`required ${errors.multipleImages && touched.multipleImages ? "border-danger": ""}`} type= "file" accept=".jpg, .jpeg, .png, .webp" multiple id="multipleImages" name="multipleImages" onClick={(event)=> event.target.value = null} onChange={(event)=>{ setFieldValue("multipleImages", event.currentTarget.files)}} onBlur={handleBlur} autoComplete="off" hidden/>
                                    {values.multipleImages?.length ? `${values.multipleImages.length} image(s) selected` : "Upload Images"}
                                </label>
                            </div>

                            <input className={`required ${errors.summary && touched.summary ? "border-danger": ""} w-100 me-0 mb-3`} type="text" placeholder="Summary" name="summary" value={values.summary} onChange={handleChange} onBlur={handleBlur} autoComplete="off"/>

                            <textarea className={`required ${errors.description && touched.description ? "border-danger": ""} m-0`} placeholder="Description" name="description" value={values.description} onChange={handleChange} onBlur={handleBlur} autoComplete="off"/>

                            {errors.logo && touched.logo && errors.logo !== "Required" ? <p className="mb-4 text-danger w-100">{errors.logo}</p> : ""}
                            {errors.singleImage && touched.singleImage && errors.singleImage !== "Required" ? <p className="mb-4 text-danger w-100">{errors.singleImage}</p> : ""}
                            {errors.multipleImages && touched.multipleImages && errors.multipleImages !== "Required" ? <p className="mb-4 text-danger w-100">{errors.multipleImages}</p> : ""}

                            <button disabled={isSubmitting} type="submit">{portEdit ? `${portUpdating ? "Updating..." : "Update"}` : `${portSending ? "Posting..." : "Post"}`}</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </section>
  )
}

export default memo(AdminPortfolioForm);