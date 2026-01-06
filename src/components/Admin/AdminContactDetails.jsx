import { useCallback, useEffect, useMemo, useState } from 'react'
import { deleteAllContact, deleteContact, getContact } from '../../api/databaseApi/contactApi';
import Loader2 from '../Loader/Loader2';
import FilterableTable from '../FilterableTable';
import { useTimedAlert } from '../../context/AlertProvider';
import { useConfirmAlert } from '../../context/ConfirmProvider';

export default function AdminContactDetails() {

    const [loadingCont, setLoadingCont] = useState(true);
    const [contacts, setContacts] = useState(null);
    const { showAlert } = useTimedAlert();
    const { confirm } = useConfirmAlert();

    // Getting the Contacts Details
    useEffect(() => {
        async function fetchContacts() {
            try {
                const res = await getContact();
                setContacts(res.data);
            } catch (error) {
                console.error("Error while fetching Contacts details", error);
            } finally {
                setLoadingCont(false);
            }
        }
        fetchContacts();
    }, []);

    // Deleting Contact's Details
    const handleContactDelete = useCallback(async(contactId)=>{
        const confirmed = await confirm("Are you sure you want to delete this Message?");
        if (confirmed) {
            try {
                const res = await deleteContact(contactId);
                if (res.status === 200) {
                    setContacts((prev) => prev.filter((contact) => contact._id !== contactId));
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

    // Deleting All Contacts Details
    const handleContactDeleteAll = useCallback(async()=>{
        const confirmed = await confirm("Are you sure you want to delete all Messages?");
        if (confirmed) {
            try {
                const res = await deleteAllContact();
                if (res.status === 200) {
                    setContacts();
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
            key: 'full_name',
            label: 'Name'
        },
        {
            key: 'email_address',
            label: 'Email'
        },
        {
            key: 'message',
            label: 'Message'
        },
    ], []);

    const actions = useMemo(() => [
        {
            label: "Delete",
            className: "btn-danger",
            onClick: (row) => handleContactDelete(row._id),
        },
    ], [handleContactDelete]);

    const expandableRow = useCallback((row)=>(
        <div className="p-2">
            {columns.map((curItem, index)=>{
            return (
                <p className="mb-1" key={index}><strong>{curItem.label}:</strong> {row[curItem.key]}</p>
            )
            })}
        </div>
    ), []);

  return (
    <>
        {loadingCont ?
            <Loader2/>
          :
            <>
                {contacts && contacts.length !== 0 ? 
                    <section className="blogSidebarArea commonSection">
                        <div className="container">
                            <div className="singleTesti text-center mb-5">
                                <h2>Messages</h2>
                            </div>
                            <FilterableTable
                                data={contacts}
                                columns={columns}
                                defaultItemsPerPage={5}
                                actions={actions}
                                expandableRow={expandableRow}
                            />
                            { contacts.length === 1 ? null
                              :
                                <div className="clearAll">
                                    <button className="btn btn-danger mt-5" onClick={handleContactDeleteAll}>Delete All</button>
                                </div>
                            }
                        </div>
                    </section>
                  :
                    <section className="blogSidebarArea commonSection">
                        <div className="singleTesti text-center">
                            <h2>No New <img className="testiImg" src="/images/MAKEDREAMSlogo.webp" alt="Makedreams Logo"/><span>Messages</span></h2>
                        </div>
                    </section>
                }
            </>
        }
    </>
  )
};