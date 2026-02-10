import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { deleteAllProject, deleteProject, getAdminProject, postProject, updateProject } from '../../../api/databaseApi/portfolioApi';
import Loader2 from '../../Loader/Loader2';
import FilterableTable from '../../FilterableTable';
import AdminPortServiceWrapper from './AdminPortServiceWrapper';
import { useTimedAlert } from '../../../context/AlertProvider';
import { useConfirmAlert } from '../../../context/ConfirmProvider';
import useShowFormAndScroll from '../../../hooks/useShowFormAndScroll';
import AdminPortService from './AdminPortService/AdminPortService';
import AdminPortfolioForm from './AdminPortfolioForm';
import { getPortService } from '../../../api/databaseApi/portServicesApi';

export default function AdminPortfolioDetails() {

    // For Scrolling to Portfolio Form
    const adminPortForm = useRef(null);

    const [portSending, setPortSending] = useState(false);
    const [portUpdating, setPortUpdating] = useState(false);
    const [portEdit, setPortEdit] = useState(false);
    const [loadingPort, setLoadingPort] = useState(true);
    const [port, setPort] = useState(null);
    const [loadingPortServ, setLoadingPortServ] = useState(true);
    const [serviceList, setServiceList] = useState([]);
    const [updateData, setUpdateData] = useState({});
    const memoizedUpdateData = useMemo(() => updateData, [updateData?._id]);
    const { showAlert } = useTimedAlert();
    const { confirm } = useConfirmAlert();
    const {showForm, openForm, toggleForm} = useShowFormAndScroll(adminPortForm);    

    // Getting the Portfolio Details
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

    // Getting the Portfolio's Services Details
    const fetchPortServ = useCallback(async()=>{
        try {
            const res = await getPortService();
            setServiceList(res.data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoadingPortServ(false);
        }
    }, []);

    useEffect(()=>{
        fetchPortServ();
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
        openForm();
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
                logo: logo?.url ?
                    <div className="clientTestiImg3">
                        <img src={logo.url} alt={logo?.filename || `Portfolio's logo`} className="mb-3"/>
                    </div>
                    :
                    <div className="clientTestiImg3">
                        <img src={`${import.meta.env.VITE_API_KEY}/${logo?.path}`} alt={logo?.filename || `Portfolio's logo`} className="mb-3"/>
                    </div>,
                logoData: {
                    url: logo?.url || "",
                    path: logo?.path || "",
                    filename: logo?.filename || "No logo",
                },
                singleImageData: {
                    url: singleImage?.url || "",
                    path: singleImage?.path || "",
                    filename: singleImage?.filename || "No image",
                },
                multipleImagesData: multipleImages.map((curImg, index)=>({
                    url: curImg?.url || "",
                    path: curImg?.path || "",
                    filename: curImg?.filename || "No image",
                }))
            }));
            setItems(mapped);
        }
    }, [port]);

    const expandableRow = useCallback((row)=>(
        <div className="p-2">
            <p className="mb-1"><strong>Title:</strong> {row.title}</p>
            {row.singleImageData &&
                <>
                    <p className="mb-1"><strong>Cover Image:</strong> </p>
                    {row.singleImageData?.url ?
                        <img src={row.singleImageData.url} alt={row.singleImageData?.filename || `Portfolio's image`} className="mb-3 admin-desc-img"/>
                        :
                        <img src={`${import.meta.env.VITE_API_KEY}/${row.singleImageData.path}`} alt={row.singleImageData?.filename || `Portfolio's image`} className="mb-3 admin-desc-img"/>
                    }
                </>
            }
            <p className="mb-1"><strong>Services Used:</strong> {row.service.map((curService, index) => (
                    <React.Fragment key={index}>
                        {index > 0 && <>, </>}
                        {curService.label}
                    </React.Fragment>
                ))}
            </p>
            {row.multipleImagesData.length !== 0 &&
                <div className="mb-3">
                    <p className="mb-1"><strong>Uploaded Images:</strong> </p>
                    {row.multipleImagesData.map((curImg, index)=>{
                        return (
                            <React.Fragment key={index}>
                                {index > 0 && <> , </>}
                                {curImg?.url ?
                                    <img src={curImg?.url} alt={curImg?.filename || `Portfolio image number ${index + 1}`} className="admin-desc-mul-img mb-3"/>
                                    :
                                    <img src={`${import.meta.env.VITE_API_KEY}/${curImg.path}`} alt={curImg?.filename || `Portfolio image number ${index + 1}`} className="admin-desc-mul-img mb-3"/>
                                }
                            </React.Fragment>
                        )
                    })}
                </div>
            }
            {row.url &&<a href={row.url} target="_blank" className="mb-3">View Project</a>}
            <p><strong>Description:</strong> </p>
            {row.description[0] === "<" ?
                <div className="folioItemDesc">
                    <div dangerouslySetInnerHTML={{ __html: row.description }} />
                </div>
              :
                <p className="mb-3">{row.description}</p>
            }
        </div>
    ), []);

  return (
    <>
        <AdminPortfolioForm adminPortForm={adminPortForm} showForm={showForm} toggleForm={toggleForm} portEdit={portEdit} setPortEdit={setPortEdit} portUpdating={portUpdating} setPortUpdating={setPortUpdating} portSending={portSending} setPortSending={setPortSending} addPortData={addPortData} updatePortData={updatePortData} updateData={updateData} setUpdateData={setUpdateData} serviceList={serviceList}/>
        {loadingPort ?
            <Loader2 background="transparent" after={false}/>
          :
            <>
                {port && port.length !== 0 ?
                    <div className="sub-container">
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
                                <button className="btn btn-danger mt-3" onClick={handlePortDeleteAll}>Delete All</button>
                            </div>
                        }
                    </div>
                  :
                    <div className="sub-container">
                        <div className="singleTesti text-center">
                            <h2>No Projects <img className="testiImg" src="/images/MAKEDREAMSlogo.webp" alt=""/><span>Added</span></h2>
                        </div>
                    </div>
                }
            </>
        }
        <AdminPortService serviceList={serviceList} setServiceList={setServiceList} fetchPortServ={fetchPortServ} loadingPortServ={loadingPortServ}/>
        {/* <AdminPortServiceWrapper adminPortForm={adminPortForm} showForm={showForm} toggleForm={toggleForm} portEdit={portEdit} setPortEdit={setPortEdit} portUpdating={portUpdating} setPortUpdating={setPortUpdating} portSending={portSending} setPortSending={setPortSending} addPortData={addPortData} updatePortData={updatePortData} updateData={memoizedUpdateData} setUpdateData={setUpdateData}/> */}
    </>
  )
};