import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { deleteAllEvents, deleteEvent, getAdminEvent, postEvent, updateEvent } from '../../../api/databaseApi/eventApi';
import Loader2 from '../../Loader/Loader2';
import AdminEventComments from './AdminEventComments';
import FilterableTable from '../../FilterableTable';
// import AdminEventCatWrapper from './AdminEventCatWrapper';
import { useTimedAlert } from '../../../context/AlertProvider';
import { useConfirmAlert } from '../../../context/ConfirmProvider';
import useShowFormAndScroll from '../../../hooks/useShowFormAndScroll';
import AdminEventForm from './AdminEventForm';
import AdminEveCategory from './AdminEventCategory/AdminEveCategory';
import { getEventCategory } from '../../../api/databaseApi/eventsCategoryApi';

export default function AdminEventsDetails() {

    // For Scrolling to Event Form
    const adminEveForm = useRef(null);
    // const scrollToSection = useCallback((ref)=>{
    //     ref.current?.scrollIntoView({
    //         behavior: "smooth",
    //         block: "start",
    //     });
    // }, []);

    const [eveSending, setEveSending] = useState(false);
    const [eveUpdating, setEveUpdating] = useState(false);
    const [eveEdit, setEveEdit] = useState(false);
    const [loadingEve, setLoadingEve] = useState(true);
    const [eve, setEve] = useState(null);
    const [loadingEveCate, setLoadingEveCate] = useState(true);
    const [categoryList, setCategoryList] = useState([]);
    const [updateData, setUpdateData] = useState({});
    const memoizedUpdateData = useMemo(() => updateData, [updateData?._id]);
    const [areAllDeleted, setAreAllDeleted] = useState(false);
    const [items, setItems] = useState([]);
    const { showAlert } = useTimedAlert();
    const { confirm } = useConfirmAlert();
    const {showForm, openForm, toggleForm} = useShowFormAndScroll(adminEveForm);

    // Getting the Events Details
    const fetchEve = useCallback(async()=>{
        try {
            const res = await getAdminEvent();
            setEve(res.data);
        } catch (error) {
            console.error("Error while fetching Events details: ", error);
        } finally {
            setLoadingEve(false);
        }
    }, []);

    useEffect(() => {
        fetchEve();
    }, []);

    // Getting the Event's Categories Details
    const fetchCategories = useCallback(async()=>{
        try {
            const res = await getEventCategory();
            setCategoryList(res.data);
        } catch (error) {
            console.error("Error while fetching Event's Categories details: ", error);
        } finally {
            setLoadingEveCate(false);
        }
    }, []);

    useEffect(()=>{
        fetchCategories();
    }, []);

    //Posting New Event's Details
    const addEveData = useCallback(async(values)=>{
        try {
            const response = await postEvent(values);
            showAlert(response.data.message, "success");
            fetchEve();
        } catch (error) {
            const message =
                error.response?.data?.error ||
                error.message ||
                "An unexpected error occurred";
            showAlert(message, "danger");
            console.error("Submission error: ", error);
        } finally {
            setEveSending(false);
        }
    }, [fetchEve]);

    //Modifying Event's Details
    const handleEveModify = useCallback(async(curEve)=>{
        setUpdateData(curEve);
        setEveEdit(true);
        openForm();
    }, []);

    const updateEveData = useCallback(async(values)=>{
        try {
            for (let [key, valuesId] of values.entries()) {
                if (key === "id"){
                    const response =  await updateEvent(valuesId, values);
                    setUpdateData({});
                    fetchEve();
                    setEveEdit(false);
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
            setEveUpdating(false);
        }
    }, [fetchEve]);

    // Deleting Event's Details
    const handleEveDelete = useCallback(async(eveId)=>{
        const confirmed = await confirm("Are you sure you want to delete this event's detail?");
        if (confirmed) {
            try {
                const res = await deleteEvent(eveId);
                setEve((prev) => prev.filter((eve) => eve._id !== eveId));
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

    // Deleting All Events Details
    const handleEveDeleteAll = useCallback(async()=>{
        const confirmed = await confirm("Are you sure you want to delete all Events Details?");
        if (confirmed) {
            try {
                const res = await deleteAllEvents();
                if (res.status === 200) {
                    setEve();
                    setAreAllDeleted(true);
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
            key: 'singleImage',
            label: 'Single Image',
            filter: false,
        },
        {
            key: 'categoryLabel',
            label: 'Category',
        },
        {
            key: 'title',
            label: 'Title'
        },
    ], []);

    const actions = useMemo(() => [
        {
            label: "Edit",
            className: "btn-secondary",
            onClick: (row) => handleEveModify(row),
        },
        {
            label: "Delete",
            className: "btn-danger",
            onClick: (row) => handleEveDelete(row._id),
        },
    ], [handleEveModify, handleEveDelete]);

    useEffect(()=>{
        if (eve && eve.length>0) {
            const mapped = eve.map(({ _id, category, title, description, singleImage, multipleImages, video }, index)=>({
                index: index+1,
                _id,
                categoryLabel: category?.label,
                category: {
                    key: category?.key,
                    label: category?.label
                },
                title,
                description,
                singleImage: singleImage?.url ?
                    <img src={singleImage?.url} alt={singleImage?.filename || `Event's image`} style={{height: "100px", width: "150px"}}/>
                    :
                    <img src={`${import.meta.env.VITE_API_KEY}/${singleImage?.path}`} alt={singleImage?.filename || `Event's image`} style={{height: "100px", width: "150px"}}/>,
                singleImageData: {
                    url: singleImage?.url || "",
                    path: singleImage?.path || "",
                    filename: singleImage?.filename || "No image",
                },
                multipleImagesData: multipleImages.map((curImg, index)=>({
                    url: curImg?.url || "",
                    path: curImg?.path || "",
                    filename: curImg?.filename || "No image",
                })),
                videoData: {
                    url: video?.url || "",
                    path: video?.path || "",
                    filename: video?.filename || "No video",
                },
            }));
            setItems(mapped);
        }
    }, [eve]);

    const expandableRow = useCallback((row)=>(
        <div className="p-2">
            <p className="mb-1"><strong>Title:</strong> {row.Title}</p>
            <p className="mb-1"><strong>Category:</strong> {row.category.label}</p>
            {row.singleImageData &&
                <>
                    <p className="mb-1"><strong>Posted image:</strong> </p>
                    {row.singleImageData?.url ?
                        <img src={row.singleImageData.url} alt={row.singleImageData?.filename || `Event's image`} className="mb-3 admin-desc-img"/>
                        :
                        <img src={`${import.meta.env.VITE_API_KEY}/${row.singleImageData.path}`} alt={row.singleImageData?.filename || `Event's image`} className="mb-3 admin-desc-img"/>
                    }
                </>
            }
            {row.multipleImagesData.length !== 0 &&
                <div className="mb-3">
                    <p className="mb-1"><strong>Uploaded Images:</strong> </p>
                    {row.multipleImagesData.map((curImg, index)=>{
                        return (
                            <React.Fragment key={index}>
                                {index > 0 && <> , </>}
                                {curImg?.url ?
                                    <img src={curImg?.url} alt={curImg?.filename || `Event image number ${index + 1}`} className="admin-desc-mul-img mb-3"/>
                                    :
                                    <img src={`${import.meta.env.VITE_API_KEY}/${curImg.path}`} alt={curImg?.filename || `Event image number ${index + 1}`} className="admin-desc-mul-img mb-3"/>
                                }
                            </React.Fragment>
                        )
                    })}
                </div>
            }
            <p className="mb-1"><strong>Description:</strong> </p>
            <div className="postPage">
                <div className="blogPostContent">
                    {row.description[0] === "<" ?
                        <div dangerouslySetInnerHTML={{ __html: row.description }} />
                        :
                        <p className="mb-3">{row.description}</p>
                    }
                </div>
            </div>
            {row.videoData.url &&
                <>
                    <p className="mb-1"><strong>Uploaded Video:</strong> </p>
                    <video controls className="admin-desc-img">
                        <source src={row.videoData.url} type="video/mp4"/>
                        Your browser does not support the video.
                    </video>
                </>
            }
        </div>
    ), []);

  return (
    <>
        <AdminEventForm adminEveForm={adminEveForm} showForm={showForm} toggleForm={toggleForm} eveEdit={eveEdit} setEveEdit={setEveEdit} eveUpdating={eveUpdating} setEveUpdating={setEveUpdating} eveSending={eveSending} setEveSending={setEveSending} addEveData={addEveData} updateEveData={updateEveData} updateData={memoizedUpdateData} setUpdateData={setUpdateData} categoryList={categoryList}/>
        {loadingEve ?
            <Loader2 background="transparent" after={false}/>
          :
            <>
                {eve && eve.length !== 0 ?
                    // <section className="blogSidebarArea commonSection">
                    //     <div className="container">
                    <div className="sub-container">
                        <div className="singleTesti text-center mb-5">
                            <h2>Posted <img className="testiImg" src="/images/MAKEDREAMSlogo.webp" alt=""/><span>Event{ eve.length === 1 ? "" : "s" }</span></h2>
                        </div>
                        <FilterableTable
                            data={items}
                            columns={columns}
                            defaultItemsPerPage={5}
                            actions={actions}
                            expandableRow={expandableRow}
                        />
                        {eve.length === 1 ? null
                            :
                            <div className="clearAll">
                                <button className="btn btn-danger mt-3" onClick={handleEveDeleteAll}>Delete All</button>
                            </div>
                        }
                    </div>
                    //     </div>
                    // </section>
                  :
                    // <section className="blogSidebarArea commonSection">
                    <div className="sub-container">
                        <div className="singleTesti text-center">
                            <h2>No Events <img className="testiImg" src="/images/MAKEDREAMSlogo.webp" alt=""/><span>Added</span></h2>
                        </div>
                    </div>
                    // </section>
                }
            </>
        }
        <AdminEventComments areAllDeleted={areAllDeleted}/>
        <AdminEveCategory categoryList={categoryList} setCategoryList={setCategoryList} fetchCategories={fetchCategories} loadingEveCate={loadingEveCate}/>
    </>
  )
};