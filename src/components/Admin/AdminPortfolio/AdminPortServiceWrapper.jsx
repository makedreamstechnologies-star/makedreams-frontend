import { memo, useCallback, useEffect, useState } from 'react'
import { getPortService } from '../../../api/databaseApi/portServicesApi';
import AdminPortfolioForm from './AdminPortfolioForm';
import AdminPortService from './AdminPortService/AdminPortService';

const AdminPortServiceWrapper = ({ adminPortForm, portEdit, portUpdating, setPortUpdating, portSending, setPortSending, addPortData, updatePortData, updateData }) => {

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
        <AdminPortfolioForm adminPortForm={adminPortForm} portEdit={portEdit} portUpdating={portUpdating} setPortUpdating={setPortUpdating} portSending={portSending} setPortSending={setPortSending} addPortData={addPortData} updatePortData={updatePortData} updateData={updateData} serviceList={serviceList}/>
        <AdminPortService serviceList={serviceList} setServiceList={setServiceList} fetchPortServ={fetchPortServ} loadingPortServ={loadingPortServ}/>
    </>
  )
}

export default memo(AdminPortServiceWrapper);