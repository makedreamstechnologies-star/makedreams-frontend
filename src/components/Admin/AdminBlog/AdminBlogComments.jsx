import { memo, useCallback, useEffect, useMemo, useState } from 'react'
import Loader2 from '../../Loader/Loader2';
import { deleteAllComBlog, deleteComBlog, deleteRepBlog, getAdminComBlog } from '../../../api/databaseApi/blogApi';
import FilterableTable from '../../FilterableTable';
import { useTimedAlert } from '../../../context/AlertProvider';
import { useConfirmAlert } from '../../../context/ConfirmProvider';

const AdminBlogComments = ({ areAllDeleted }) => {

    const [loadingComm, setLoadingComm] = useState(true);
    const [blogs, setBlogs] = useState(null);
    const { showAlert } = useTimedAlert();
    const { confirm } = useConfirmAlert();

    //Getting the Blog Details
    const fetchBlog = useCallback(async()=>{
        try {
            const res = await getAdminComBlog();
            setBlogs(res.data);
        } catch (error) {
            console.error("Error in fetching Blogs details", error);
        } finally {
            setLoadingComm(false);
        }
    }, []);

    useEffect(() => {
        fetchBlog();
    }, []);

    // Deleting Comment
    const handleDeleteComment = useCallback(async(blogId, commentId)=>{
        const confirmed = await confirm("Are you sure you want to delete this Comment?");
        if (confirmed) {
            try {
                const res = await deleteComBlog(blogId, commentId);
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
    const handleDeleteAllComment = useCallback(async(blogId)=>{
        const confirmed = await confirm("Are you sure you want to delete all Comments?");
        if (confirmed) {
            try {
                const res = await deleteAllComBlog(blogId);
                if (res.status === 200) {
                    // setBlog((prev) => prev.filter((curBlog) => curBlog._id !== ))
                    fetchBlog();
                    // setItems((prev) => prev.filter((comment) => comment.blogId !== blogId));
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
    const handleDeleteReply = useCallback(async(blogId, commentId, replyId)=>{
        const confirmed = await confirm("Are you sure you want to delete this Reply message?");
        if (confirmed) {
            try {
                const res = await deleteRepBlog(blogId, commentId, replyId);
                showAlert(res.data.message, "success");
                if (res.status === 200) {
                    fetchBlog();
                    // setItems((prevComment) => prevComment.map((curComment)=>{
                    //     if (curComment.commentId === commentId) {
                    //         return {
                    //             ...curComment,
                    //             replies: curComment.replies.filter((reply) => reply._id !== replyId)
                    //         }
                    //     }
                    // }));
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

    const columns = useMemo(() => [
        {
            key: 'blogTitle',
            label: 'Blog Title'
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
            onClick: (row) => handleDeleteComment(row.blogId, row._id),
            // onClick: (row) => handleDeleteComment(row.blogId, row.commentId),
        },
    ], [handleDeleteComment]);

    const [items, setItems] = useState([]);
    useEffect(()=>{
        if (blogs && blogs.length>0) {
            const mapped = blogs.flatMap((curBlog, blogIndex) =>
                curBlog.comments.map((curComment, commentIndex) => ({
                    blogIndex: blogIndex+1,
                    commentIndex: commentIndex + 1,
                    blogId: curBlog._id,
                    blogTitle: curBlog.title,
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
    }, [blogs]);

    const expandableRow = useCallback((row)=>(
        <div className="p-3">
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
                                <td><button className="btn btn-danger btn-sm" onClick={()=>handleDeleteReply(row.blogId, row._id, curReply._id)}>Delete</button></td>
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
            <Loader2 background="transparent" after={false}/>
          :
            <>
                {items && items.length !== 0 && !areAllDeleted ?
                    // <section className="blogSidebarArea commonSection">
                        // <div className="container">
                        <div className="sub-container">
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
                            { items.length === 1 ? null
                              :
                                <details className="details mt-3">
                                    <summary className="btn btn-danger fw-semibold cursor-pointer">Bulk comment actions</summary>
                                    {blogs.map((curBlog, index) =>
                                        curBlog.comments.length > 0 && (
                                            <div className="bulk-action-bar d-flex justify-content-between align-items-center mt-3 mb-3" key={index}>
                                                <span className="text-danger fw-semibold">
                                                    Delete all comments from "{curBlog.title}" blog.
                                                </span>
                                                <button
                                                    className="btn btn-danger btn-sm"
                                                    onClick={() => handleDeleteAllComment(curBlog._id)}
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        )
                                    )}
                                </details>
                            }
                        </div>
                        // </div>
                    // </section>
                  :
                    // <section className="blogSidebarArea commonSection">
                    <div className="sub-container">
                        <div className="singleTesti text-center">
                            <h2>No New <img className="testiImg" src="/images/MAKEDREAMSlogo.webp" alt=""/><span>Comments on Blogs</span></h2>
                        </div>
                    </div>
                    // </section>
                }
            </>
        }
    </>
  )
};

export default memo(AdminBlogComments);