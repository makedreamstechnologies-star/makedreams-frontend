import { memo, useCallback, useEffect, useState } from 'react'
import AdminEveCategory from './AdminEventCategory/AdminEveCategory';
import AdminEventForm from './AdminEventForm';
import { getEventCategory } from '../../../api/databaseApi/eventsCategoryApi';

const AdminEventCatWrapper = ({ adminEveForm, eveEdit, eveUpdating, setEveUpdating, eveSending, setEveSending, addEveData, updateEveData, updateData }) => {

    const [categoryList, setCategoryList] = useState([]);
    const [loadingEveCate, setLoadingEveCate] = useState(true);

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

  return (
    <>
        <AdminEventForm adminEveForm={adminEveForm} eveEdit={eveEdit} eveUpdating={eveUpdating} setEveUpdating={setEveUpdating} eveSending={eveSending} setEveSending={setEveSending} addEveData={addEveData} updateEveData={updateEveData} updateData={updateData} categoryList={categoryList}/>
        <AdminEveCategory categoryList={categoryList} setCategoryList={setCategoryList} fetchCategories={fetchCategories} loadingEveCate={loadingEveCate}/>
    </>
  )
}

export default memo(AdminEventCatWrapper);