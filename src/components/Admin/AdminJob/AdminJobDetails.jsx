import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import AdminJobForm from './AdminJobForm';
import { deleteAllJob, deleteJob, getJob, postJob, updateJob } from '../../../api/databaseApi/jobApi';
import Loader2 from '../../Loader/Loader2';
import AdminApplDetails from '../AdminApplDetails';
import FilterableTable from '../../FilterableTable';
import { useTimedAlert } from '../../../context/AlertProvider';
import { useConfirmAlert } from '../../../context/ConfirmProvider';

export default function AdminJobDetails() {

    // For Scrolling to Job Form
    const adminJobForm = useRef(null);
    const scrollToSection = useCallback((ref)=>{
        window.scrollTo({
        top: ref.current.offsetTop,
        behavior: 'smooth'
        })
    }, []);

    const [jobSending, setJobSending] = useState(false);
    const [jobUpdating, setJobUpdating] = useState(false);
    const [jobEdit, setJobEdit] = useState(false);
    const [loadingJob, setLoadingJob] = useState(true);
    const [job, setJob] = useState(null);
    const [updateData, setUpdateData] = useState({});
    const { showAlert } = useTimedAlert();
    const { confirm } = useConfirmAlert();

    //Getting the Job Details
    const fetchJob = useCallback(async()=>{
        try {
            const res = await getJob();
            setJob(res.data)
        } catch (error) {
            console.error("Error while fetching Job details: ", error);
        } finally {
            setLoadingJob(false);
        }
    }, [])
    useEffect(() => {
        fetchJob();
    }, []);

    //Posting New Job
    const addJobData = useCallback(async(values)=>{
        try {
            const response = await postJob(values);
            fetchJob();
            showAlert(response.data.message, "success");
        } catch (error) {
            const message =
                error.response?.data?.error ||
                error.message ||
                "An unexpected error occurred";
            showAlert(message, "danger");
            console.error("Submission error: ", error);
        } finally {
            setJobSending(false);
        }
    }, [fetchJob]);

    //Modifying Job Details
    const handleJobModify = useCallback(async(curJob)=>{
        setUpdateData(curJob);
        setJobEdit(true);
        scrollToSection(adminJobForm);
    }, []);

    const updateJobData = useCallback(async(values)=>{
        try {
            const response =  await updateJob(values.id, values);
            setUpdateData({});
            fetchJob();
            setJobEdit(false);
            showAlert(response.data.message, "success");
        } catch (error) {
            const message =
                error.response?.data?.error ||
                error.message ||
                "An unexpected error occurred";
            showAlert(message, "danger");
            console.error("Update error: ", error);
        } finally {
            setJobUpdating(false);
        }
    }, [fetchJob]);

    // Deleting Job Details
    const handleJobDelete = useCallback(async(jobId)=>{
        const confirmed = await confirm("Are you sure you want to delete this job?");
        if (confirmed) {
            try {
                const res = await deleteJob(jobId);
                setJob((prev) => prev.filter((job) => job._id !== jobId));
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

    // Deleting All Jobs Details
    const handleJobDeleteAll = useCallback(async()=>{
        const confirmed = await confirm("Are you sure you want to delete all Jobs Details?");
        if (confirmed) {
            try {
                const res = await deleteAllJob();
                if (res.status === 200) {
                    setJob();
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
            key: 'title',
            label: 'Title'
        },
        {
            key: 'position',
            label: "Position"
        },
        {
            key: 'experience',
            label: 'Experience'
        },
        {
            key: 'qualification',
            label: 'Qualification'
        },
    ], []);

    const actions = useMemo(() => [
        {
            label: "Edit",
            className: "btn-secondary",
            onClick: (row) => handleJobModify(row),
        },
        {
            label: "Delete",
            className: "btn-danger",
            onClick: (row) => handleJobDelete(row._id),
        },
    ], [handleJobModify, handleJobDelete]);
    
    const expandableRow = useCallback((row)=>(
        <div className="p-2">
            <p className="mb-1"><strong>Title:</strong> {row.title}</p>
            <p className="mb-1"><strong>For Position:</strong> {row.position}</p>
            <p className="mb-1"><strong>Description:</strong> {row.description}</p>
        </div>
    ), []);

  return (
    <>
        {loadingJob ?
            <Loader2/>
          :
            <>
                {job && job.length !== 0 ?
                    <section className="blogSidebarArea commonSection">
                        <div className="container">
                            <div className="singleTesti text-center mb-5">
                                <h2>Posted <img className="testiImg" src="/images/MAKEDREAMSlogo.webp" alt=""/><span>Job{ job.length === 1 ? "" : "s" }</span></h2>
                            </div>
                            <FilterableTable
                                data={job}
                                columns={columns}
                                defaultItemsPerPage={5}
                                actions={actions}
                                expandableRow={expandableRow}
                            />
                            {/* <div className="row">
                                <div className="col"></div>
                                <div className="col-auto ms-auto">
                                    <div className="row">
                                        <label className="form-label col-auto col-form-label" htmlFor="">Items per page</label>
                                        <div className="col-auto">
                                            <select className="form-select">
                                                <option value="5">5</option>
                                                <option value="10">10</option>
                                                <option value="20">20</option>
                                                <option value="50">50</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            </div> */}
                            {job.length === 1 ? null
                              :
                                <div className="clearAll">
                                    <button className="btn btn-danger mt-5" onClick={handleJobDeleteAll}>Delete All</button>
                                </div>
                            }
                        </div>
                    </section>
                  :
                    <section className="blogSidebarArea commonSection">
                        <div className="singleTesti text-center">
                            <h2>No Job <img className="testiImg" src="/images/MAKEDREAMSlogo.webp" alt=""/><span>Posted</span></h2>
                        </div>
                    </section>
                }
            </>
        }
        <AdminJobForm adminJobForm={adminJobForm} jobEdit={jobEdit} jobUpdating={jobUpdating} setJobUpdating={setJobUpdating} jobSending={jobSending} setJobSending={setJobSending} addJobData={addJobData} updateJobData={updateJobData} updateData={updateData}/>
        <AdminApplDetails/>
    </>
  )
};