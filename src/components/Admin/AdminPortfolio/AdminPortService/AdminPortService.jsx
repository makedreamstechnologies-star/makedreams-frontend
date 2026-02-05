import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import AdminPortServForm from './AdminPortServForm';
import { deleteAllPortServices, deletePortService, postPortService, updatePortService } from '../../../../api/databaseApi/portServicesApi';
import Loader2 from '../../../Loader/Loader2';
import FilterableTable from '../../../FilterableTable';
import { useTimedAlert } from '../../../../context/AlertProvider';
import { useConfirmAlert } from '../../../../context/ConfirmProvider';
import useShowFormAndScroll from '../../../../hooks/useShowFormAndScroll';

const AdminPortService = ({ serviceList, setServiceList, fetchPortServ, loadingPortServ }) => {

    // For Scrolling to Portfolio's Service Form
    const adminPortServForm = useRef(null);

    const [portServSend, setPortServSend] = useState(false);
    const [portServUpdate, setPortServUpdate] = useState(false);
    const [portServEdit, setPortServEdit] = useState(false);
    const [updateData, setUpdateData] = useState({});
    const memoizedUpdateData = useMemo(() => updateData, [updateData?._id]);
    const { showAlert } = useTimedAlert();
    const { confirm } = useConfirmAlert();
    const {showForm, openForm, toggleForm} = useShowFormAndScroll(adminPortServForm);

    //Posting New Portfolio's Service Details
    const addPortServ = useCallback(async(values)=>{
        try {
            const response = await postPortService(values);
            fetchPortServ();
            showAlert(response.data.message, "success");
        } catch (error) {
            const message =
                error.response?.data?.error ||
                error.message ||
                "An unexpected error occurred";
            showAlert(message, "danger");
            console.error("Submission error: ", error);
        } finally {
            setPortServSend(false);
        }
    }, [fetchPortServ]);

    //Modifying Portfolio's Service Details
    const handlePortServModify = useCallback(async(curPS)=>{
        setUpdateData(curPS);
        setPortServEdit(true);
        openForm();
    }, []);

    const updatePortServ = useCallback(async(values)=>{
        try {
            const response =  await updatePortService(values.id, values);
            setUpdateData({});
            fetchPortServ();
            setPortServEdit(false);
            showAlert(response.data.message, "success");
        } catch (error) {
            const message =
                error.response?.data?.error ||
                error.message ||
                "An unexpected error occurred";
            showAlert(message, "danger");
            console.error("Update error: ", error);
        } finally {
            setPortServUpdate(false);
        }
    }, [fetchPortServ]);

    // Deleting Portfolio's Service Details
    const handlePortServDelete = useCallback(async(portSerId)=>{
        const confirmed = await confirm("Are you sure you want to delete this Portfolio's Service?");
        if (confirmed) {
            try {
                const res = await deletePortService(portSerId);
                setServiceList((prev) => prev.filter((portSer) => portSer._id !== portSerId));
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

    // Deleting All Portfolio's Services Details
    const handlePortServDeleteAll = useCallback(async()=>{
        const confirmed = await confirm("Are you sure you want to delete all Portfolio's Services?");
        if (confirmed) {
            try {
                const res = await deleteAllPortServices();
                if (res.status === 200) {
                    setServiceList();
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
            onClick: (row) => handlePortServModify(row),
        },
        {
            label: "Delete",
            className: "btn-danger",
            onClick: (row) => handlePortServDelete(row._id),
        },
    ], [handlePortServModify, handlePortServDelete]);

    const [items, setItems] = useState([]);
    useEffect(()=>{
        if (serviceList && serviceList.length>0) {
            const mapped = serviceList.map(({ _id, key, label }, index)=>({
                index: index+1,
                _id,
                key,
                label
            }));
            setItems(mapped);
        }
    }, [serviceList]);

  return (
    <>
        {loadingPortServ ?
            <Loader2 background="transparent" after={false}/>
          :
            <>
                {serviceList && serviceList.length !== 0 ?
                    <div className="sub-container">
                        <div className="singleTesti text-center mb-5">
                            <h2>Posted <img className="testiImg" src="/images/MAKEDREAMSlogo.webp" alt=""/><span>Service{ serviceList.length === 1 ? "" : "s" } Details</span></h2>
                        </div>
                        <FilterableTable
                            data={items}
                            columns={columns}
                            defaultItemsPerPage={5}
                            actions={actions}
                        />
                        {serviceList.length === 1 ? null
                            :
                            <div className="clearAll">
                                <button className="btn btn-danger mt-3" onClick={handlePortServDeleteAll}>Delete All</button>
                            </div>
                        }
                    </div>
                  :
                    <div className="sub-container">
                        <div className="singleTesti text-center">
                            <h2>No Project's<img className="testiImg" src="/images/MAKEDREAMSlogo.webp" alt=""/><span>Services Added</span></h2>
                        </div>
                    </div>
                }
            </>
        }
        <AdminPortServForm adminPortServForm={adminPortServForm} showForm={showForm} toggleForm={toggleForm} portServEdit={portServEdit} setPortServEdit={setPortServEdit} portServUpdate={portServUpdate} setPortServUpdate={setPortServUpdate} portServSend={portServSend} setPortServSend={setPortServSend} addPortServ={addPortServ} updatePortServ={updatePortServ} updateData={memoizedUpdateData} setUpdateData={setUpdateData}/>
    </>
  )
};

export default memo(AdminPortService);