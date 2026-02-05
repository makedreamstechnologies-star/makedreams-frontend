import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import AdminFunFactsForm from './AdminFunFactsForm';
import { getFunFacts, updateFunFact } from '../../../api/databaseApi/funFactsApi';
import Loader2 from '../../Loader/Loader2';
import FilterableTable from '../../FilterableTable';
import { useTimedAlert } from '../../../context/AlertProvider';
import useShowFormAndScroll from '../../../hooks/useShowFormAndScroll';

export default function AdminFunFactsDetails() {

    // For Scrolling to Fun Fact's Form
    const adminFunFactForm = useRef(null);

    const [funFactSend, setFunFactSend] = useState(false);
    const [funFactUpdate, setFunFactUpdate] = useState(false);
    const [funFactEdit, setFunFactEdit] = useState(false);
    const [loadingFunFact, setLoadingFunFact] = useState(true);
    const [funFact, setFunFact] = useState(null);
    const [updateData, setUpdateData] = useState({});
    const memoizedUpdateData = useMemo(() => updateData, [updateData?._id]);
    const { showAlert } = useTimedAlert();
    const {showForm, openForm, toggleForm} = useShowFormAndScroll(adminFunFactForm);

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

    //Modifying Fun Fact's Details
    const handleFunFactModify = useCallback(async(curFF)=>{
        setUpdateData(curFF);
        setFunFactEdit(true);
        openForm();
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
    ], [handleFunFactModify]);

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
            <Loader2 background="transparent" after={false}/>
          :
            <>
                {funFact && funFact.length !== 0 ?
                    <div className="sub-container">
                        <div className="singleTesti text-center mb-5">
                            <h2>Posted <img className="testiImg" src="/images/MAKEDREAMSlogo.webp" alt=""/><span>Fun Fact{ funFact.length === 1 ? "" : "s" } Details</span></h2>
                        </div>
                        <FilterableTable
                            data={items}
                            columns={columns}
                            defaultItemsPerPage={5}
                            actions={actions}
                        />
                    </div>
                  :
                    <div className="sub-container">
                        <div className="singleTesti text-center">
                            <h2>No Fun Facts<img className="testiImg" src="/images/MAKEDREAMSlogo.webp" alt=""/><span>Added</span></h2>
                        </div>
                    </div>
                }
            </>
        }
        <AdminFunFactsForm adminFunFactForm={adminFunFactForm} showForm={showForm} toggleForm={toggleForm} funFactEdit={funFactEdit} setFunFactEdit={setFunFactEdit} funFactUpdate={funFactUpdate} setFunFactUpdate={setFunFactUpdate} funFactSend={funFactSend} setFunFactSend={setFunFactSend} updateFF={updateFF} updateData={memoizedUpdateData} setUpdateData={setUpdateData}/>
    </>
  )
};