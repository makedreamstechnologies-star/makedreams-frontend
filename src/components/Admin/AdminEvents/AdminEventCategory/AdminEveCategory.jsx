import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import AdminEveCateForm from './AdminEveCateForm';
import { deleteAllEventsCategories, deleteEventCategory, postEventCategory, updateEventCategory } from '../../../../api/databaseApi/eventsCategoryApi';
import Loader2 from '../../../Loader/Loader2';
import FilterableTable from '../../../FilterableTable';
import { useTimedAlert } from '../../../../context/AlertProvider';
import { useConfirmAlert } from '../../../../context/ConfirmProvider';

const AdminEveCategory = ({ categoryList, setCategoryList, fetchCategories, loadingEveCate }) => {

    // For Scrolling to Event Form
    const adminEveCateForm = useRef(null);
    const scrollToSection = useCallback((ref)=>{
        window.scrollTo({
        top: ref.current.offsetTop, 
        behavior: 'smooth'
        })
    }, []);

    const [eveCateSend, setEveCateSend] = useState(false);
    const [eveCateUpdate, setEveCateUpdate] = useState(false);
    const [eveCateEdit, setEveCateEdit] = useState(false);
    // const [loadingEveCate, setLoadingEveCate] = useState(true);
    // const [categoryList, setCategoryList] = useState(null);
    const [updateData, setUpdateData] = useState({});
    const memoizedUpdateData = useMemo(() => updateData, [updateData?._id]);
    const { showAlert } = useTimedAlert();
    const { confirm } = useConfirmAlert();

    // Getting the Event's Categories Details
    // const fetchCategories = useCallback(async()=>{
    //     try {
    //         const res = await getEventCategory();
    //         setCategoryList(res.data);
    //     } catch (error) {
    //         console.error("Error while fetching Event's Categories details: ", error);
    //     } finally {
    //         setLoadingEveCate(false);
    //     }
    // }, [])
    // useEffect(() => {
    //     fetchCategories();
    // }, []);

    //Posting New Event's Category Details
    const addEveCate = useCallback(async(values)=>{
        try {
            const response = await postEventCategory(values);
            fetchCategories();
            showAlert(response.data.message, "success");
        } catch (error) {
            const message =
                error.response?.data?.error ||
                error.message ||
                "An unexpected error occurred";
            showAlert(message, "danger");
            console.error("Submission error: ", error);
        } finally {
            setEveCateSend(false);
        }
    }, [fetchCategories]);

    //Modifying Event's Category Details
    const handleEveCateModify = useCallback(async(curEve)=>{
        setUpdateData(curEve);
        setEveCateEdit(true);
        scrollToSection(adminEveCateForm);
    }, []);

    const updateEveCate = useCallback(async(values)=>{
        try {
            const response =  await updateEventCategory(values.id, values);
            setUpdateData({});
            fetchCategories();
            setEveCateEdit(false);
            showAlert(response.data.message, "success");
        } catch (error) {
            const message =
                error.response?.data?.error ||
                error.message ||
                "An unexpected error occurred";
            showAlert(message, "danger");
            console.error("Update error: ", error);
        } finally {
            setEveCateUpdate(false);
        }
    }, [fetchCategories]);

    // Deleting Event's Category Details
    const handleEveCateDelete = useCallback(async(eveId)=>{
        const confirmed = await confirm("Are you sure you want to delete this category?");
        if (confirmed) {
            try {
                const res = await deleteEventCategory(eveId);
                setCategoryList((prev) => prev.filter((eve) => eve._id !== eveId));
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

    // Deleting All Event's Categories Details
    const handleEveCateDeleteAll = useCallback(async()=>{
        const confirmed = await confirm("Are you sure you want to delete all Events Categories Details?");
        if (confirmed) {
            try {
                const res = await deleteAllEventsCategories();
                if (res.status === 200) {
                    setCategoryList();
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
            key: 'label',
            label: 'Label',
        },
        {
            key: 'key',
            label: 'Key',
        },
    ], []);

    const actions = useMemo(() => [
        {
            label: "Edit",
            className: "btn-secondary",
            onClick: (row) => handleEveCateModify(row),
        },
        {
            label: "Delete",
            className: "btn-danger",
            onClick: (row) => handleEveCateDelete(row._id),
        },
    ], [handleEveCateModify, handleEveCateDelete]);

    const [items, setItems] = useState([]);
    useEffect(()=>{
        if (categoryList && categoryList.length>0) {
            const mapped = categoryList.map(({ _id, key, label }, index)=>({
                index: index+1,
                _id,
                key,
                label
            }));
            setItems(mapped);
        }
    }, [categoryList]);

  return (
    <>
        {loadingEveCate ?
            <Loader2/>
          :
            <>
                {categoryList && categoryList.length !== 0 ?
                    <section className="blogSidebarArea commonSection">
                        <div className="container">
                            <div className="singleTesti text-center mb-5">
                                <h2>Posted <img className="testiImg" src="/images/MAKEDREAMSlogo.webp" alt=""/><span>{ categoryList.length === 1 ? "Category" : "Categories" }</span></h2>
                            </div>
                            <FilterableTable
                                data={items}
                                columns={columns}
                                defaultItemsPerPage={5}
                                actions={actions}
                            />
                            {categoryList.length === 1 ? null
                                :
                                <div className="clearAll">
                                    <button className="btn btn-danger mt-5" onClick={handleEveCateDeleteAll}>Delete All</button>
                                </div>
                            }
                        </div>
                    </section>
                  :
                    <section className="blogSidebarArea commonSection">
                        <div className="singleTesti text-center">
                            <h2>No Event's <img className="testiImg" src="/images/MAKEDREAMSlogo.webp" alt=""/><span>Categories Posted</span></h2>
                        </div>
                    </section>
                }
            </>
        }
        <AdminEveCateForm adminEveCateForm={adminEveCateForm} eveCateEdit={eveCateEdit} eveCateUpdate={eveCateUpdate} setEveCateUpdate={setEveCateUpdate} eveCateSend={eveCateSend} setEveCateSend={setEveCateSend} addEveCate={addEveCate} updateEveCate={updateEveCate} updateData={memoizedUpdateData}/>
    </>
  )
};

export default memo(AdminEveCategory);