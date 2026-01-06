import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { deleteAllProject, deleteProject, getAdminProject, postProject, updateProject } from '../../../api/databaseApi/portfolioApi';
import Loader2 from '../../Loader/Loader2';
import FilterableTable from '../../FilterableTable';
import AdminPortServiceWrapper from './AdminPortServiceWrapper';
import { useTimedAlert } from '../../../context/AlertProvider';
import { useConfirmAlert } from '../../../context/ConfirmProvider';

export default function AdminPortfolioDetails() {

    // For Scrolling to Portfolio Form
    const adminPortForm = useRef(null);
    const scrollToSection = useCallback((ref)=>{
        window.scrollTo({
        top: ref.current.offsetTop,
        behavior: 'smooth'
        })
    }, []);

    const [portSending, setPortSending] = useState(false);
    const [portUpdating, setPortUpdating] = useState(false);
    const [portEdit, setPortEdit] = useState(false);
    const [loadingPort, setLoadingPort] = useState(true);
    const [port, setPort] = useState(null);
    const [updateData, setUpdateData] = useState({});
    const memoizedUpdateData = useMemo(() => updateData, [updateData?._id]);
    const { showAlert } = useTimedAlert();
    const { confirm } = useConfirmAlert();

    // Getting the Image Details
    const fetchPort = useCallback(async()=>{
        try {
            const res = await getAdminProject();
            setPort(res.data)
        } catch (error) {
            console.error("Error while fetching Portfolio details: ", error);
        } finally {
            setLoadingPort(false);
        }
    }, []);

    useEffect(() => {
        fetchPort();
    }, []);

    //Posting New Image
    const addPortData = useCallback(async(values)=>{
        try {
            const response = await postProject(values);
            fetchPort();
            showAlert(response.data.message, "success");
        } catch (error) {
            const message =
                error.response?.data?.error ||
                error.message ||
                "An unexpected error occurred";
            showAlert(message, "danger");
            console.error("Submission error: ", error);
        } finally {
            setPortSending(false);
        }
    }, [fetchPort]);

    //Modifying Image Details
    const handlePortModify = useCallback(async(curPort)=>{
        setUpdateData(curPort);
        setPortEdit(true);
        scrollToSection(adminPortForm);
    }, []);

    const updatePortData = useCallback(async(values)=>{
        try {
            for (let [key, valuesId] of values.entries()) {
                if (key === "id"){
                    const response =  await updateProject(valuesId, values);
                    setUpdateData({});
                    fetchPort();
                    setPortEdit(false);
                    showAlert(response.data.message, "success");
                }
            }
        } catch (error) {
            const message =
                error.response?.data?.error ||
                error.message ||
                "An unexpected error occurred";
            showAlert(message, "danger");
            console.error("Update error: ", error);
        } finally {
            setPortUpdating(false);
        }
    }, [fetchPort]);

    // Deleting Image Details
    const handlePortDelete = useCallback(async(portId)=>{
        const confirmed = await confirm("Are you sure you want to delete this Project's detail?");
        if (confirmed) {
            try {
                const res = await deleteProject(portId);
                setPort((prev) => prev.filter((port) => port._id !== portId));
                showAlert(res.data.message, "success");
            } catch (error) {
                const message =
                    error.response?.data?.error ||
                    error.message ||
                    "An unexpected error occurred";
                showAlert(message, "danger");
            }
        }
    }, []);

    // Deleting All Images Details
    const handlePortDeleteAll = useCallback(async()=>{
        const confirmed = await confirm("Are you sure you want to delete all Projects details?");
        if (confirmed) {
            try {
                const res = await deleteAllProject();
                if (res.status === 200) {
                    setPort();
                }
                showAlert(res.data.message, "success");
            } catch (error) {
                const message =
                    error.response?.data?.error ||
                    error.message ||
                    "An unexpected error occurred";
                showAlert(message, "danger");
                console.error(error);
            }
        }
    }, []);

    const columns = useMemo(() => [
        {
            key: 'logo',
            label: 'Logo',
            filter: false,
        },
        {
            key: 'serviceLabel',
            label: 'Service Used',
        },
        {
            key: 'title',
            label: 'Title',
        },
        {
            key: 'summary',
            label: 'Summary',
        },
    ], []);

    const actions = useMemo(() => [
        {
            label: "Edit",
            className: "btn-secondary",
            onClick: (row) => handlePortModify(row),
        },
        {
            label: "Delete",
            className: "btn-danger",
            onClick: (row) => handlePortDelete(row._id),
        },
    ], [handlePortModify, handlePortDelete]);

    const [items, setItems] = useState([]);
    useEffect(()=>{
        if (port && port.length>0) {
            const mapped = port.map(({ _id, service, title, url, summary, description, logo, singleImage, multipleImages }, index)=>({
                index: index+1,
                _id,
                serviceLabel: service.map((curService, index) => (
                    <React.Fragment key={curService.key}>
                        {index > 0 && <>, </>}
                        {curService.label}
                    </React.Fragment>
                )),
                service: service.map((curType)=>({
                    key: curType.key,
                    label: curType.label,
                })),
                title,
                url,
                summary,
                description,
                logo: <div className="clientTestiImg3"><img src={logo?.url} alt={logo?.filename || 'Project logo'} className="mb-3"/></div>,
                logoData: {
                    url: logo?.url || "",
                    contentType: logo?.contentType || "No contentType",
                    filename: logo?.filename || "No logo",
                },
                singleImageData: {
                    url: singleImage?.url || "",
                    contentType: singleImage?.contentType || "No contentType",
                    filename: singleImage?.filename || "No image",
                },
                multipleImagesData: multipleImages.map((curImg, index)=>({
                    url: curImg.url || "",
                    contentType: curImg?.contentType || "No contentType",
                    filename: curImg?.filename || "No image",
                }))
            }));
            setItems(mapped);
        }
    }, [port]);

    const expandableRow = useCallback((row)=>(
        <div className="p-2">
            <p className="mb-1"><strong>Title:</strong> {row.title}</p>
            <p className="mb-1"><strong>Cover Image:</strong> </p>
            {row.singleImageData.contentType !== "No contentType" && <img src={row.singleImageData.url} alt={row.singleImageData?.filename || 'Portfolio image'} className="admin-desc-img mb-3"/>}
            <p className="mb-1"><strong>Services Used:</strong> {row.service.map((curService, index) => (
                    <React.Fragment key={index}>
                        {index > 0 && <>, </>}
                        {curService.label}
                    </React.Fragment>
                ))}
            </p>
            <div className="mb-3">
                <p className="mb-1"><strong>Uploaded Images:</strong> </p>
                {row.multipleImagesData && row.multipleImagesData.map((curImg, index)=>{
                    return (
                        <React.Fragment key={index}>
                            {index > 0 && <> , </>}
                            <img src={curImg.url} alt={curImg?.filename || `Portfolio image number ${index + 1}`} className="admin-desc-mul-img mb-3"/>
                        </React.Fragment>
                    )
                })}
            </div>
            <p className="mb-1"><strong>Description:</strong> </p>
            {row.description[0] === "<" ? <div dangerouslySetInnerHTML={{ __html: row.description }} /> : <p className="mb-3">{row.description}</p>}
            <a href={row.url} target="_blank" className="mb-3">View Project</a>
        </div>
    ), []);

  return (
    <>
        {loadingPort ?
            <Loader2/>
          :
            <>
                {port && port.length !== 0 ?
                    <section className="blogSidebarArea commonSection">
                        <div className="container">
                            <div className="singleTesti text-center mb-5">
                                <h2>Posted <span>Project{ port.length === 1 ? "" : "s" }</span></h2>
                            </div>
                            <FilterableTable
                                data={items}
                                columns={columns}
                                defaultItemsPerPage={5}
                                actions={actions}
                                expandableRow={expandableRow}
                            />
                            {port.length === 1 ? null
                                :
                                <div className="clearAll">
                                    <button className="btn btn-danger mt-5" onClick={handlePortDeleteAll}>Delete All</button>
                                </div>
                            }
                        </div>
                    </section>
                  :
                    <section className="blogSidebarArea commonSection">
                        <div className="singleTesti text-center">
                            <h2>No Projects <img className="testiImg" src="/images/MAKEDREAMSlogo.webp" alt=""/><span>Posted</span></h2>
                        </div>
                    </section>
                }
            </>
        }
        <AdminPortServiceWrapper adminPortForm={adminPortForm} portEdit={portEdit} portUpdating={portUpdating} setPortUpdating={setPortUpdating} portSending={portSending} setPortSending={setPortSending} addPortData={addPortData} updatePortData={updatePortData} updateData={memoizedUpdateData}/>
    </>
  )
};