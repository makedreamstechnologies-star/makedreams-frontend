import { useCallback, useEffect, useMemo, useState } from 'react'
import { deleteAllAppl, deleteAppl, getAppl, getResumeAppl } from '../../api/databaseApi/applicationApi';
import Loader2 from '../Loader/Loader2';
import FilterableTable from '../FilterableTable';
import { useTimedAlert } from '../../context/AlertProvider';
import { useConfirmAlert } from '../../context/ConfirmProvider';

export default function AdminApplDetails() {

    const [loadingAppl, setLoadingAppl] = useState(true);
    const [applicants, setApplicants] = useState(null);
    const { showAlert } = useTimedAlert();
    const { confirm } = useConfirmAlert();

    // Getting the applicants Details
    useEffect(() => {
        async function fetchApplicants() {
            try {
                const res = await getAppl();
                setApplicants(res.data);
            } catch (error) {
                console.error("Error while fetching Applicants details", error);
            } finally {
                setLoadingAppl(false);
            }
        }
        fetchApplicants();
    }, []);

    // Downloading Resume
    const downloadResume = useCallback(async (id, fullName, position) => {
        try {
            const res = await getResumeAppl(id);
            const blob = new Blob([res.data], { type: 'application/pdf' });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `${fullName}_${position}_Resume.pdf`;
            a.click();
            window.URL.revokeObjectURL(url);
        } catch (error) {
            const message =
                error.response?.data?.error ||
                error.message ||
                "An unexpected error occurred";
            showAlert(message, "danger");
            console.error("Error downloading resume: ", error);
        }
    }, []);

    // Preview Resume
    const previewResume = useCallback(async (id, name) => {
        try {
            const res = await getResumeAppl(id);
            const blob = new Blob([res.data], { type: 'application/pdf' });
            const url = window.URL.createObjectURL(blob);
            // , document.title = `${name} Resume`
            // window.open(url, '_blank');

            // Open a new window you control
            const newWindow = window.open("", "_blank");
            if (newWindow) {
                newWindow.document.title = `${name} Resume`;
                newWindow.document.body.style.margin = "0";
                newWindow.document.body.style.height = "100vh";

                // Inject iframe for PDF
                const iframe = newWindow.document.createElement("iframe");
                iframe.src = url;
                iframe.style.width = "100%";
                iframe.style.height = "100%";
                iframe.style.border = "none";
                newWindow.document.body.appendChild(iframe);
            }
            setTimeout(() => URL.revokeObjectURL(url), 5000);
        } catch (error) {
            const message =
                error.response?.data?.error ||
                error.message ||
                "An unexpected error occurred";
            showAlert(message, "danger");
            console.error("Error previewing resume: ", error);
        }
    }, []);

    // Deleting Applicant's Details
    const handleApplDelete = useCallback(async(applicantId)=>{
        const confirmed = await confirm("Are you sure you want to delete this Applicant's Details?");
        if (confirmed) {
            try {
                const res = await deleteAppl(applicantId);
                if (res.status === 200) {
                    setApplicants((prev) => prev.filter((applicant) => applicant._id !== applicantId));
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

    // Deleting All Applicants Details
    const handleApplDeleteAll = useCallback(async()=>{
        const confirmed = await confirm("Are you sure you want to delete all Applicants Details?");
        if (confirmed) {
            try {
                const res = await deleteAllAppl();
                if (res.status === 200) {
                    setApplicants();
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
            label: "Email"
        },
        {
            key: 'phone_number',
            label: 'Phone Number'
        },
        {
            key: 'position',
            label: 'Position'
        },
    ], []);

    const actions = useMemo(() => [
        {
            label: "Preview",
            className: "btn-secondary",
            onClick: (row) => previewResume(row._id, row.full_name),
        },
        {
            label: "Download",
            className: "btn-primary",
            // customButton: (row) => <a key={row._id} target="_blank" className={`btn btn-sm m-2 ms-0 btn-primary}`} href={`${import.meta.env.VITE_API_KEY}/api/applications/${row._id}/resume`}>Download</a>,
            onClick: (row) => downloadResume(row._id, row.full_name, row.position),
        },
        {
            label: "Delete",
            className: "btn-danger",
            onClick: (row) => handleApplDelete(row._id),
        },
    ], [previewResume, downloadResume, handleApplDelete]);

  return (
    <>
        {loadingAppl ?
            <Loader2 background="transparent" after={false}/>
          :
            <>
                {applicants && applicants.length !== 0 ?
                    <div className="sub-container">
                        <div className="singleTesti text-center mb-5">
                            <h2>Applicant{ applicants.length === 1 ? "'s" : "s" } <img className="testiImg" src="/images/MAKEDREAMSlogo.webp" alt=""/><span>Details</span></h2>
                        </div>
                        <FilterableTable
                            data={applicants}
                            columns={columns}
                            defaultItemsPerPage={5}
                            actions={actions}
                        />
                        {applicants.length === 1 ? null
                            :
                            <div className="clearAll">
                                <button className="btn btn-danger mt-3" onClick={handleApplDeleteAll}>Delete All</button>
                            </div>
                        }
                    </div>
                    :
                    <div className="sub-container">
                        <div className="singleTesti text-center">
                            <h2>No New <img className="testiImg" src="/images/MAKEDREAMSlogo.webp" alt=""/><span>Applicants</span></h2>
                        </div>
                    </div>
                }
            </>
        }
    </>
  )
};