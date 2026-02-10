import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import AdminReviewForm from './AdminReviewForm';
import Loader2 from '../../Loader/Loader2';
import { deleteAllReview, deleteReview, getReview, postReview, updateReview } from '../../../api/databaseApi/reviewApi';
import FilterableTable from '../../FilterableTable';
import { useTimedAlert } from '../../../context/AlertProvider';
import { useConfirmAlert } from '../../../context/ConfirmProvider';
import useShowFormAndScroll from '../../../hooks/useShowFormAndScroll';

export default function AdminReviewDetails() {

  // For Scrolling to Review Form
    const adminReviewForm = useRef(null);

    const [reviewSending, setReviewSending] = useState(false);
    const [reviewUpdating, setReviewUpdating] = useState(false);
    const [reviewEdit, setReviewEdit] = useState(false);
    const [loadingReview, setLoadingReview] = useState(true);
    const [review, setReview] = useState(null);
    const [updateData, setUpdateData] = useState({});
    const memoizedUpdateData = useMemo(() => updateData, [updateData?._id]);
    const { showAlert } = useTimedAlert();
    const { confirm } = useConfirmAlert();
    const {showForm, openForm, toggleForm} = useShowFormAndScroll(adminReviewForm);

    //Getting the Review Details
    const fetchReview = useCallback(async()=>{
        try {
            const res = await getReview();
            setReview(res.data)
        } catch (error) {
            console.error("Error while fetching Review details: ", error);
        } finally {
            setLoadingReview(false);
        }
    }, [])
    useEffect(() => {
        fetchReview();
    }, []);

    //Posting New Review
    const addReview = useCallback(async(values)=>{
        try {
            const response = await postReview(values);
            fetchReview();
            showAlert(response.data.message, "success");
        } catch (error) {
            const message =
                error.response?.data?.error ||
                error.message ||
                "An unexpected error occurred";
            showAlert(message, "danger");
            console.error("Submission error: ", error);
        } finally {
            setReviewSending(false);
        }
    }, [fetchReview]);

    //Modifying Review Details
    const handleReviewModify = useCallback(async(curReview)=>{
        setUpdateData(curReview);
        setReviewEdit(true);
        openForm();
    }, []);

    const updateReviewData = useCallback(async(values)=>{
        try {
            for (let [key, valuesId] of values.entries()) {
                if (key === "id"){
                    const response =  await updateReview(valuesId, values);
                    setUpdateData({});
                    fetchReview();
                    setReviewEdit(false);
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
            setReviewUpdating(false);
        }
    }, [fetchReview]);

    // Deleting Review Details
    const handleReviewDelete = useCallback(async(reviewId)=>{
        const confirmed = await confirm("Are you sure you want to delete this review?");
        if (confirmed) {
            try {
                const res = await deleteReview(reviewId);
                setReview((prev) => prev.filter((review) => review._id !== reviewId));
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

    // Deleting All Reviews Details
    const handleReviewDeleteAll = useCallback(async()=>{
        const confirmed = await confirm("Are you sure you want to delete all Reviews Details?");
        if (confirmed) {
            try {
                const res = await deleteAllReview();
                if (res.status === 200) {
                    setReview();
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
            key: 'reviewBy',
            label: 'Name',
        },
        {
            key: 'reviewText',
            label: 'Review',
        },
    ], []);

    const actions = useMemo(() => [
        {
            label: "Edit",
            className: "btn-secondary",
            onClick: (row) => handleReviewModify(row),
        },
        {
            label: "Delete",
            className: "btn-danger",
            onClick: (row) => handleReviewDelete(row._id),
        },
    ], [handleReviewModify, handleReviewDelete]);

    const [items, setItems] = useState([]);
    useEffect(()=>{
        if (review && review.length>0) {
            const mapped = review.map(({ _id, reviewBy, reviewText, profileImage }, index)=>({
                index: index+1,
                _id,
                reviewBy,
                reviewText,
                profileImage: 
                <div className="clientTestiImg2">
                    {profileImage?.url ?
                        <img src={profileImage.url} alt={profileImage?.filename || `Reviewer's image`} className="mb-3"/>
                        :
                        <img src={`${import.meta.env.VITE_API_KEY}/${profileImage.path}`} alt={profileImage?.filename || `Reviewer's image`} className="mb-3"/>
                    }
                </div>,
                profileImageData: {
                    url: profileImage?.url || "",
                    path: profileImage?.path || "",
                    filename: profileImage?.filename || "No image",
                },
            }));
            setItems(mapped);
        }
    }, [review]);

  return (
    <>
        <AdminReviewForm adminReviewForm={adminReviewForm} showForm={showForm} toggleForm={toggleForm} reviewEdit={reviewEdit} setReviewEdit={setReviewEdit} reviewUpdating={reviewUpdating} setReviewUpdating={setReviewUpdating} reviewSending={reviewSending} setReviewSending={setReviewSending} addReview={addReview} updateReviewData={updateReviewData} updateData={memoizedUpdateData} setUpdateData={setUpdateData}/>
        {loadingReview ?
            <Loader2 background="transparent" after={false}/>
          :
            <>
                {review && review.length !== 0 ?
                    <div className="sub-container">
                        <div className="singleTesti text-center mb-5">
                            <h2>Posted <img className="testiImg" src="/images/MAKEDREAMSlogo.webp" alt=""/><span>Testimonial{ review.length === 1 ? "" : "s" }</span></h2>
                        </div>
                        <FilterableTable
                            data={items}
                            columns={columns}
                            defaultItemsPerPage={5}
                            actions={actions}
                        />
                        {review.length === 1 ? null
                            :
                            <div className="clearAll">
                                <button className="btn btn-danger mt-3" onClick={handleReviewDeleteAll}>Delete All</button>
                            </div>
                        }
                    </div>
                  :
                    <div className="sub-container">
                        <div className="singleTesti text-center">
                            <h2>No Review <img className="testiImg" src="/images/MAKEDREAMSlogo.webp" alt=""/><span>Added</span></h2>
                        </div>
                    </div>
                }
            </>
        }
    </>
  )
};