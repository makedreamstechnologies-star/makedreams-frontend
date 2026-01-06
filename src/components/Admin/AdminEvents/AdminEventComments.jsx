import { memo, useCallback, useEffect, useMemo, useState } from 'react'
import Loader2 from '../../Loader/Loader2';
import { deleteAllComEvent, deleteComEvent, deleteRepEvent, getAdminComEvent } from '../../../api/databaseApi/eventApi';
import FilterableTable from '../../FilterableTable';
import { useTimedAlert } from '../../../context/AlertProvider';
import { useConfirmAlert } from '../../../context/ConfirmProvider';

const AdminEventComments = ({ areAllDeleted }) => {

    const [loadingComm, setLoadingComm] = useState(true);
    const [events, setEvents] = useState(null);
    const { showAlert } = useTimedAlert();
    const { confirm } = useConfirmAlert();

    //Getting the Event Details
    const fetchEvent = useCallback(async()=>{
        try {
            // const res = await getAdminEvent();
            const res = await getAdminComEvent();
            setEvents(res.data);
        } catch (error) {
            console.error("Error in fetching Events details", error);
        } finally {
            setLoadingComm(false);
        }
    }, []);

    useEffect(() => {
        fetchEvent();
    }, []);

    // Deleting Comment
    const handleDeleteComment = useCallback(async(eventId, commentId)=>{
        const confirmed = await confirm("Are you sure you want to delete this Comment?");
        if (confirmed) {
            try {
                const res = await deleteComEvent(eventId, commentId);
                showAlert(res.data.message, "success");
                if (res.status === 200) {
                    setItems((prev) => prev.filter((comment) => comment._id !== commentId));
                }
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

    // Deleting All Comments Details
    const handleDeleteAllComment = useCallback(async(eventId)=>{
        const confirmed = await confirm("Are you sure you want to delete all Comments?");
        if (confirmed) {
            try {
                const res = await deleteAllComEvent(eventId);
                if (res.status === 200) {
                    fetchEvent();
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

    // Deleting Reply
    const handleDeleteReply = useCallback(async(eventId, commentId, replyId)=>{
        const confirmed = await confirm("Are you sure you want to delete this Reply message?");
        if (confirmed) {
            try {
                const res = await deleteRepEvent(eventId, commentId, replyId);
                if (res.status === 200) {
                    fetchEvent();
                    // setItems((prevComment) => prevComment.map((curComment)=>{
                    //     if (curComment.commentId === commentId) {
                    //         return {
                    //             ...curComment,
                    //             replies: curComment.replies.filter((reply) => reply._id !== replyId)
                    //         }
                    //     }
                    // }));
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
            key: 'eventTitle',
            label: 'Event Title',
        },
        {
            key: 'commentIndex',
            label: 'Comment Index',
        },
        {
            key: 'commenterName',
            label: 'Commenter Name',
        },
        {
            key: 'commentEmail',
            label: 'Comment Email',
        },
        {
            key: 'createdOn',
            label: 'Created On',
        },
        {
            key: 'commentText',
            label: 'Comment Text',
        },
    ], []);

    const actions = useMemo(() => [
        {
            label: "Delete",
            className: "btn-danger",
            onClick: (row) => handleDeleteComment(row.eventId, row._id),
            // onClick: (row) => handleDeleteComment(row.eventId, row.commentId),
        },
    ], [handleDeleteComment]);

    const [items, setItems] = useState([]);
    useEffect(()=>{
        if (events && events.length>0) {
            const mapped = events.flatMap((curEvent, eventIndex) =>
                curEvent.comments.map((curComment, commentIndex) => ({
                    eventIndex: eventIndex+1,
                    commentIndex: commentIndex + 1,
                    eventId: curEvent._id,
                    eventTitle: curEvent.title,
                    _id: curComment._id,
                    commenterName: curComment.commenterName,
                    commentEmail: curComment.commentEmail,
                    createdOn: curComment.createdOn,
                    commentText: curComment.commentText,
                    replies: curComment.replies,
                }))
            );
            setItems(mapped);
        }
    }, [events]);

    const expandableRow = useCallback((row)=>(
        <div className="p-2">
            {row.replies && row.replies.length > 0 ?
                <>
                    <h6 className="mt-3">Replies:</h6>
                    <table className="table table-bordered table-hover table-sm mt-2">
                        <thead className="table-light">
                            <tr>
                            <th></th>
                            <th>Reply By</th>
                            <th>Email</th>
                            <th>Created At</th>
                            <th>Reply Text</th>
                            <th>Delete</th>
                            </tr>
                        </thead>
                        <tbody>
                            {row.replies.map((curReply, index) => (
                            <tr key={index}>
                                <td>{index + 1}</td>
                                <td>{curReply.replyBy}</td>
                                <td>{curReply.replierEmail}</td>
                                <td>{curReply.createdOn}</td>
                                <td>{curReply.replyText}</td>
                                <td><button className="btn btn-danger btn-sm" onClick={()=>handleDeleteReply(row.eventId, row._id, curReply._id)}>Delete</button></td>
                            </tr>
                            ))}
                        </tbody>
                    </table>
                </>
                :
                <p>No replies on this comment.</p>
            }
        </div>
    ), []);

  return (
    <>
        {loadingComm ?
            <Loader2/>
          :
            <>
                {items && items.length !== 0 && !areAllDeleted ?
                    <section className="blogSidebarArea commonSection">
                        <div className="container">
                            <div className="singleTesti text-center mb-5">
                                <h2>Comments</h2>
                            </div>
                            <FilterableTable
                                data={items}
                                columns={columns}
                                defaultItemsPerPage={5}
                                actions={actions}
                                expandableRow={expandableRow}
                            />
                            {/* { items.length === 1 ? null
                              :
                                <div className="clearAll">
                                    <button className="btn btn-danger mt-5" onClick={()=>handleDeleteAllComment(items.eventId)}>Delete All</button>
                                </div>
                            } */}
                            { items.length === 1 ? null
                              :
                                <details className="details mt-5 mb-3">
                                    <summary className="btn btn-danger btn-sm fw-semibold cursor-pointer mb-4">Bulk comment actions</summary>
                                    {events.map((curEve, index) =>
                                        curEve.comments.length > 0 && (
                                            <div className="bulk-action-bar d-flex justify-content-between align-items-center mt-3 mb-3" key={index}>
                                                <span className="text-danger fw-semibold">
                                                    Delete comments from "{curEve.title}" event.
                                                </span>
                                                <button
                                                    className="btn btn-danger btn-sm"
                                                    onClick={() => handleDeleteAllComment(curEve._id)}
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        )
                                    )}
                                </details>
                            }
                        </div>
                    </section>
                  :
                    <section className="blogSidebarArea commonSection">
                        <div className="singleTesti text-center">
                            <h2>No New Comments <img className="testiImg" src="/images/MAKEDREAMSlogo.webp" alt=""/><span> on Event Posts</span></h2>
                        </div>
                    </section>
                }
            </>
        }
    </>
  )
};

export default memo(AdminEventComments);