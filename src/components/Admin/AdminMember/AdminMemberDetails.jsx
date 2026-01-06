import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import AdminMemberForm from './AdminMemberForm';
import { deleteAllMembers, deleteMember, getMember, postMember, updateMember } from '../../../api/databaseApi/memberApi';
import Loader2 from '../../Loader/Loader2';
import FilterableTable from '../../FilterableTable';
import { useTimedAlert } from '../../../context/AlertProvider';
import { useConfirmAlert } from '../../../context/ConfirmProvider';

export default function AdminMemberDetails() {

    // For Scrolling to Member Form
    const adminMemForm = useRef(null);
    const scrollToSection = useCallback((ref)=>{
        window.scrollTo({
        top: ref.current.offsetTop,
        behavior: 'smooth'
        })
    }, []);

    const [memSending, setMemSending] = useState(false);
    const [memUpdating, setMemUpdating] = useState(false);
    const [memEdit, setMemEdit] = useState(false);
    const [loadingMem, setLoadingMem] = useState(true);
    const [mem, setMem] = useState(null);
    const [updateData, setUpdateData] = useState({});
    const memoizedUpdateData = useMemo(() => updateData, [updateData?._id]);
    const { showAlert } = useTimedAlert();
    const { confirm } = useConfirmAlert();

    // Getting the Members Details
    const fetchMem = useCallback(async()=>{
        try {
            const res = await getMember();
            setMem(res.data)
        } catch (error) {
            console.error("Error while fetching Members details: ", error);
        } finally {
            setLoadingMem(false);
        }
    }, [])
    useEffect(() => {
        fetchMem();
    }, []);

    //Posting New Member's Details
    const addMemData = useCallback(async(values)=>{
        try {
            const response = await postMember(values);
            fetchMem();
            showAlert(response.data.message, "success");
        } catch (error) {
            const message =
                error.response?.data?.error ||
                error.message ||
                "An unexpected error occurred";
            showAlert(message, "danger");
            console.error("Submission error: ", error);
        } finally {
            setMemSending(false);
        }
    }, [fetchMem]);

    //Modifying Member's Details
    const handleMemModify = useCallback(async(curMem)=>{
        setUpdateData(curMem);
        setMemEdit(true);
        scrollToSection(adminMemForm);
    }, []);

    const updateMemData = useCallback(async(values)=>{
        try {
            for (let [key, valuesId] of values.entries()) {
                if (key === "id"){
                    const response =  await updateMember(valuesId, values);
                    setUpdateData({});
                    fetchMem();
                    setMemEdit(false);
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
            setMemUpdating(false);
        }
    }, [fetchMem]);

    // Deleting Member's Details
    const handleMemDelete = useCallback(async(memId)=>{
        const confirmed = await confirm("Are you sure you want to delete this member's detail?");
        if (confirmed) {
            try {
                const res = await deleteMember(memId);
                setMem((prev) => prev.filter((mem) => mem._id !== memId));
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

    // Deleting All Members Details
    const handleMemDeleteAll = useCallback(async()=>{
        const confirmed = await confirm("Are you sure you want to delete all Members Details in the Member?");
        if (confirmed) {
            try {
                const res = await deleteAllMembers();
                if (res.status === 200) {
                    setMem();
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
            key: 'profileImage',
            label: 'Profile Image',
            filter: false,
        },
        {
            key: 'name',
            label: 'Name',
        },
        {
            key: 'designation',
            label: 'Designation',
        },
    ], []);

    const actions = useMemo(() => [
        {
            label: "Edit",
            className: "btn-secondary",
            onClick: (row) => handleMemModify(row),
        },
        {
            label: "Delete",
            className: "btn-danger",
            onClick: (row) => handleMemDelete(row._id),
        },
    ], [handleMemModify, handleMemDelete]);

    const [items, setItems] = useState([]);
    useEffect(()=>{
        if (mem && mem.length>0) {
            const mapped = mem.map(({ _id, name, designation, url, profileImage }, index)=>({
                index: index+1,
                _id,
                name,
                designation,
                url,
                profileImage: <div className="clientTestiImg2"><img src={profileImage?.url} alt={profileImage?.filename || `Member's image`} className="mb-3"/></div>,
                // profileImage: <div className="clientTestiImg2"><img src={`${import.meta.env.VITE_API_KEY}/api/member/image/${_id}`} alt={profileImage?.filename || `Member's image`} className="mb-3"/></div>,
                profileImageData: {
                    url: profileImage?.url || "",
                    // url: `${import.meta.env.VITE_API_KEY}/api/member/image/${_id}` || "",
                    contentType: profileImage?.contentType || "No contentType",
                    filename: profileImage?.filename || "No image",
                },
            }));
            setItems(mapped);
        }
    }, [mem]);

    const expandableRow = useCallback((row)=>(
        <div className="p-2">
            {row.profileImageData.contentType !== "No contentType" && <img src={row.profileImageData?.url} alt={row.profileImageData?.filename || 'Member image'} className="admin-profile-img"/>}
            <p className="mb-1"><strong>Name:</strong> {row.name}</p>
            <p className="mb-1"><strong>Designation:</strong> {row.designation}</p>
        </div>
    ), [])

  return (
    <>
        {loadingMem ?
            <Loader2/>
          :
            <>
                {mem && mem.length !== 0 ?
                    <section className="blogSidebarArea commonSection">
                        <div className="container">
                            <div className="singleTesti text-center mb-5">
                                <h2>Posted <img className="testiImg" src="/images/MAKEDREAMSlogo.webp" alt=""/><span>Member{ mem.length === 1 ? "" : "s" } Details</span></h2>
                            </div>
                            <FilterableTable
                                data={items}
                                columns={columns}
                                defaultItemsPerPage={5}
                                actions={actions}
                                expandableRow={expandableRow}
                            />
                            {mem.length === 1 ? null
                              :
                                <div className="clearAll">
                                        <button className="btn btn-danger mt-5" onClick={handleMemDeleteAll}>Delete All</button>
                                </div>
                            }
                        </div>
                    </section>
                  :
                    <section className="blogSidebarArea commonSection">
                        <div className="singleTesti text-center">
                            <h2>No Members <img className="testiImg" src="/images/MAKEDREAMSlogo.webp" alt=""/><span>Posted</span></h2>
                        </div>
                    </section>
                }
            </>
        }
        <AdminMemberForm adminMemForm={adminMemForm} memEdit={memEdit} memUpdating={memUpdating} setMemUpdating={setMemUpdating} memSending={memSending} setMemSending={setMemSending} addMemData={addMemData} updateMemData={updateMemData} updateData={memoizedUpdateData}/>
    </>
  )
};