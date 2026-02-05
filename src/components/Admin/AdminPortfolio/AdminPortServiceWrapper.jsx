import { memo, useCallback, useEffect, useState } from 'react'
import { getPortService } from '../../../api/databaseApi/portServicesApi';
import AdminPortfolioForm from './AdminPortfolioForm';
import AdminPortService from './AdminPortService/AdminPortService';

const AdminPortServiceWrapper = ({ adminPortForm, showForm, toggleForm, portEdit, setPortEdit, portUpdating, setPortUpdating, portSending, setPortSending, addPortData, updatePortData, updateData, setUpdateData }) => {

    const [serviceList, setServiceList] = useState([]);
    const [loadingPortServ, setLoadingPortServ] = useState(true);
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

  return (
    <>
        <AdminPortfolioForm adminPortForm={adminPortForm} showForm={showForm} toggleForm={toggleForm} portEdit={portEdit} setPortEdit={setPortEdit} portUpdating={portUpdating} setPortUpdating={setPortUpdating} portSending={portSending} setPortSending={setPortSending} addPortData={addPortData} updatePortData={updatePortData} updateData={updateData} setUpdateData={setUpdateData} serviceList={serviceList}/>
        <AdminPortService serviceList={serviceList} setServiceList={setServiceList} fetchPortServ={fetchPortServ} loadingPortServ={loadingPortServ}/>
    </>
  )
}

export default memo(AdminPortServiceWrapper);