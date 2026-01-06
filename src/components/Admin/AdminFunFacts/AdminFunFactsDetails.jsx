import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import AdminFunFactsForm from './AdminFunFactsForm';
import { deleteAllFunFacts, deleteFunFact, getFunFacts, postFunFact, updateFunFact } from '../../../api/databaseApi/funFactsApi';
import Loader2 from '../../Loader/Loader2';
import FilterableTable from '../../FilterableTable';
import { useTimedAlert } from '../../../context/AlertProvider';
import { useConfirmAlert } from '../../../context/ConfirmProvider';

export default function AdminFunFactsDetails() {

    // For Scrolling to Fun Fact's Form
    const adminFunFactForm = useRef(null);
    const scrollToSection = useCallback((ref)=>{
        window.scrollTo({
        top: ref.current.offsetTop,
        behavior: 'smooth'
        })
    }, []);

    const [funFactSend, setFunFactSend] = useState(false);
    const [funFactUpdate, setFunFactUpdate] = useState(false);
    const [funFactEdit, setFunFactEdit] = useState(false);
    const [loadingFunFact, setLoadingFunFact] = useState(true);
    const [funFact, setFunFact] = useState(null);
    const [updateData, setUpdateData] = useState({});
    const memoizedUpdateData = useMemo(() => updateData, [updateData?._id]);
    const { showAlert } = useTimedAlert();
    const { confirm } = useConfirmAlert();

    // Getting the Fun Facts Details
    const fetchFF = useCallback(async()=>{
        try {
            const res = await getFunFacts();
            setFunFact(res.data);
        } catch (error) {
            console.error("Error while fetching Fun facts details: ", error);
        } finally {
            setLoadingFunFact(false);
        }
    }, []);

    useEffect(() => {
        fetchFF();
    }, []);

    //Posting New Fun Fact's Details
    const addFunFact = useCallback(async(values)=>{
        try {
            const response = await postFunFact(values);
            fetchFF();
            showAlert(response.data.message, "success");
        } catch (error) {
            const message =
                error.response?.data?.error ||
                error.message ||
                "An unexpected error occurred";
            showAlert(message, "danger");
            console.error("Submission error: ", error);
        } finally {
            setFunFactSend(false);
        }
    }, [fetchFF]);

    //Modifying Fun Fact's Details
    const handleFunFactModify = useCallback(async(curFF)=>{
        setUpdateData(curFF);
        setFunFactEdit(true);
        scrollToSection(adminFunFactForm);
    }, []);

    const updateFF = useCallback(async(values)=>{
        try {
            const response =  await updateFunFact(values.id, values);
            setUpdateData({});
            fetchFF();
            setFunFactEdit(false);
            showAlert(response.data.message, "success");
        } catch (error) {
            const message =
                error.response?.data?.error ||
                error.message ||
                "An unexpected error occurred";
            showAlert(message, "danger");
            console.error("Update error: ", error);
        } finally {
            setFunFactUpdate(false);
        }
    }, [fetchFF]);

    // Deleting Fun Fact's Details
    const handleFunFactDelete = useCallback(async(ffId)=>{
        const confirmed = await confirm("Are you sure you want to delete this funFact?");
        if (confirmed) {
            try {
                const res = await deleteFunFact(ffId);
                setFunFact((prev) => prev.filter((ff) => ff._id !== ffId));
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

    // Deleting All Fun Facts Details
    const handleFunFactDeleteAll = useCallback(async()=>{
        const confirmed = await confirm("Are you sure you want to delete all Fun Facts Details?");
        if (confirmed) {
            try {
                const res = await deleteAllFunFacts();
                if (res.status === 200) {
                    setFunFact();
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
            key: 'count',
            label: 'Count',
        },
    ], []);

    const actions = useMemo(() => [
        {
            label: "Edit",
            className: "btn-secondary",
            onClick: (row) => handleFunFactModify(row),
        },
        {
            label: "Delete",
            className: "btn-danger",
            onClick: (row) => handleFunFactDelete(row._id),
        },
    ], [handleFunFactModify, handleFunFactDelete]);

    const [items, setItems] = useState([]);
    useEffect(()=>{
        if (funFact && funFact.length>0) {
            const mapped = funFact.map(({ _id, label, count }, index)=>({
                index: index+1,
                _id,
                label,
                count
            }));
            setItems(mapped);
        }
    }, [funFact]);

  return (
    <>
        {loadingFunFact ?
            <Loader2/>
          :
            <>
                {funFact && funFact.length !== 0 ?
                    <section className="blogSidebarArea commonSection">
                        <div className="container">
                            <div className="singleTesti text-center mb-5">
                                <h2>Posted <img className="testiImg" src="/images/MAKEDREAMSlogo.webp" alt=""/><span>Fun Fact{ funFact.length === 1 ? "" : "s" } Details</span></h2>
                            </div>
                            <FilterableTable
                                data={items}
                                columns={columns}
                                defaultItemsPerPage={5}
                                actions={actions}
                            />
                            {funFact.length === 1 ? null
                              :
                                <div className="clearAll">
                                    <button className="btn btn-danger mt-5" onClick={handleFunFactDeleteAll}>Delete All</button>
                                </div>
                            }
                        </div>
                    </section>
                  :
                    <section className="blogSidebarArea commonSection">
                        <div className="singleTesti text-center">
                            <h2>No Fun Facts<img className="testiImg" src="/images/MAKEDREAMSlogo.webp" alt=""/><span>Posted</span></h2>
                        </div>
                    </section>
                }
            </>
        }
        <AdminFunFactsForm adminFunFactForm={adminFunFactForm} funFactEdit={funFactEdit} funFactUpdate={funFactUpdate} setFunFactUpdate={setFunFactUpdate} funFactSend={funFactSend} setFunFactSend={setFunFactSend} addFunFact={addFunFact} updateFF={updateFF} updateData={memoizedUpdateData}/>
    </>
  )
};