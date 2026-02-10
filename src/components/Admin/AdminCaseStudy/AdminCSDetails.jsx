import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import AdminCSForm from './AdminCSForm';
import { deleteAllCS, deleteCS, getAdminCS, postCS, updateCS } from '../../../api/databaseApi/caseStudyApi';
import Loader2 from '../../Loader/Loader2';
import FilterableTable from '../../FilterableTable';
import { useTimedAlert } from '../../../context/AlertProvider';
import { useConfirmAlert } from '../../../context/ConfirmProvider';
import useShowFormAndScroll from '../../../hooks/useShowFormAndScroll';

export default function AdminCSDetails() {

    // For Scrolling to Csfolio Form
    const adminCsForm = useRef(null);
    // const scrollToSection = useCallback((ref)=>{
    //     ref.current?.scrollIntoView({
    //         behavior: "smooth",
    //         block: "start",
    //     });
    //     // window.scrollTo({
    //     // top: ref.current.offsetTop,
    //     // behavior: 'smooth'
    //     // })
    // }, []);

    const [csSending, setCsSending] = useState(false);
    const [csUpdating, setCsUpdating] = useState(false);
    const [csEdit, setCsEdit] = useState(false);
    const [loadingCs, setLoadingCs] = useState(true);
    const [cs, setCs] = useState(null);
    const [updateData, setUpdateData] = useState({});
    const memoizedUpdateData = useMemo(() => updateData, [updateData?._id]);
    const { showAlert } = useTimedAlert();
    const { confirm } = useConfirmAlert();
    const {showForm, openForm, toggleForm} = useShowFormAndScroll(adminCsForm);

    // Getting the Case Studies Details
    const fetchCs = useCallback(async()=>{
        try {
            const res = await getAdminCS();
            setCs(res.data)
        } catch (error) {
            console.error("Error while fetching Csfolio details: ", error);
        } finally {
            setLoadingCs(false);
        }
    }, [])

    useEffect(() => {
        fetchCs();
    }, []);

    //Posting New Case Study
    const addCsData = useCallback(async(values)=>{
        try {
            const response = await postCS(values);
            showAlert(response.data.message, "success");
            fetchCs();
        } catch (error) {
            const message =
                error.response?.data?.error ||
                error.message ||
                "An unexpected error occurred";
            showAlert(message, "danger");
            console.error("Submission error: ", error);
        } finally {
            setCsSending(false);
        }
    }, [fetchCs]);

    //Modifying Case Study
    const handleCsModify = useCallback(async(curCs)=>{
        setUpdateData(curCs);
        setCsEdit(true);
        openForm();
        // scrollToSection(adminCsForm);
    }, []);

    const updateCsData = useCallback(async(values)=>{
        try {
            for (let [key, valuesId] of values.entries()) {
                if (key === "id"){
                    const res = await updateCS(valuesId, values);
                    showAlert(res.data.message, "success");
                    setUpdateData({});
                    fetchCs();
                    setCsEdit(false);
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
            setCsUpdating(false);
        }
    }, [fetchCs]);

    // Deleting Case Study
    const handleCsDelete = useCallback(async(csId)=>{
        const confirmed = await confirm("Are you sure you want to delete this Case Study's detail?");
        if (confirmed) {
            try {
                const res = await deleteCS(csId);
                setCs((prev) => prev.filter((cs) => cs._id !== csId));
                showAlert(res.data.message, "success");
                // const res = await deleteCS(csId);
                // showAlert("Case Study Deleted Successfully!", "success");
                // if (res.status === 200) {
                //     setCs((prev) => prev.filter((cs) => cs._id !== csId));
                // } else {
                //     const errorData = await res.json();
                //     console.error(errorData.error);
                // }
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

    // Deleting All Case Studies Details
    const handleCsDeleteAll = useCallback(async()=>{
        const confirmed = await confirm("Are you sure you want to delete all Case Studies details?");
        if (confirmed) {
            try {
                const res = await deleteAllCS();
                if (res.status === 200) {
                    setCs();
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
            onClick: (row) => handleCsModify(row),
        },
        {
            label: "Delete",
            className: "btn-danger",
            onClick: (row) => handleCsDelete(row._id),
        },
    ], [handleCsModify, handleCsDelete]);

    const [items, setItems] = useState([]);
    useEffect(()=>{
        if (cs && cs.length>0) {
            const mapped = cs.map(({ _id, title, summary, description, csImage }, index)=>({
                index: index+1,
                _id,
                title,
                summary,
                description,
                csImageData: {
                    url: csImage?.url || "",
                    path: csImage?.path || "",
                    filename: csImage?.filename || "No image",
                },
            }));
            setItems(mapped);
        }
    }, [cs]);

    const expandableRow = useCallback((row)=>(
        <div className="p-2">
            <p className="mb-1"><strong>Title:</strong> {row.title}</p>
            {row.csImageData &&
                <>
                    <p className="mb-1"><strong>Posted image:</strong> </p>
                    {row.csImageData?.url ?
                        <img src={row.csImageData.url} alt={row.csImageData?.filename || "Case Study image"} className="mb-3 admin-desc-img"/>
                        :
                        <img src={`${import.meta.env.VITE_API_KEY}/${row.csImageData.path}`} alt={row.csImageData?.filename || "Case Study image"} className="mb-3 admin-desc-img"/>
                    }
                </>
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
        </div>
    ), []);

  return (
    <>
        <AdminCSForm adminCsForm={adminCsForm} showForm={showForm} toggleForm={toggleForm} csEdit={csEdit} setCsEdit={setCsEdit} csUpdating={csUpdating} setCsUpdating={setCsUpdating} csSending={csSending} setCsSending={setCsSending} addCsData={addCsData} updateCsData={updateCsData} updateData={memoizedUpdateData} setUpdateData={setUpdateData}/>
        {loadingCs ?
            <Loader2 background="transparent" after={false}/>
          :
            <>
                {cs && cs.length !== 0 ?
                    // <section className="blogSidebarArea commonSection">
                        <div className="sub-container">
                            <div className="singleTesti text-center mb-5">
                                <h2>Posted <img className="testiImg" src="/images/MAKEDREAMSlogo.webp" alt=""/><span>{ cs.length === 1 ? "Case Study" : "Case Studies" }</span></h2>
                            </div>
                            <FilterableTable
                                data={items}
                                columns={columns}
                                defaultItemsPerPage={5}
                                actions={actions}
                                expandableRow={expandableRow}
                            />
                            {cs.length === 1 ? null
                              :
                                <div className="clearAll">
                                    <button className="btn btn-danger mt-3" onClick={handleCsDeleteAll}>Delete All</button>
                                </div>
                            }
                        </div>
                    // </section>
                  :
                    // <section className="blogSidebarArea commonSection">
                    <div className="sub-container">
                        <div className="singleTesti text-center">
                            <h2>No Case Studies <img className="testiImg" src="/images/MAKEDREAMSlogo.webp" alt=""/><span>Added</span></h2>
                        </div>
                    </div>
                    // </section>
                }
            </>
        }
    </>
  )
};