import { memo, useCallback, useEffect, useState } from 'react'
import AdminEveCategory from './AdminEventCategory/AdminEveCategory';
import AdminEventForm from './AdminEventForm';
import { getEventCategory } from '../../../api/databaseApi/eventsCategoryApi';

const AdminEventCatWrapper = ({ adminEveForm, showForm, toggleForm, eveEdit, setEveEdit, eveUpdating, setEveUpdating, eveSending, setEveSending, addEveData, updateEveData, updateData, setUpdateData }) => {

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
        <AdminEventForm adminEveForm={adminEveForm} showForm={showForm} toggleForm={toggleForm} eveEdit={eveEdit} setEveEdit={setEveEdit} eveUpdating={eveUpdating} setEveUpdating={setEveUpdating} eveSending={eveSending} setEveSending={setEveSending} addEveData={addEveData} updateEveData={updateEveData} updateData={updateData} setUpdateData={setUpdateData} categoryList={categoryList}/>
        <AdminEveCategory categoryList={categoryList} setCategoryList={setCategoryList} fetchCategories={fetchCategories} loadingEveCate={loadingEveCate}/>
    </>
  )
}

export default memo(AdminEventCatWrapper);