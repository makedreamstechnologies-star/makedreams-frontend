import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { deleteAllBlog, deleteBlog, getAdminBlog, postBlog, updateBlog, updateBlogStatus } from '../../../api/databaseApi/blogApi';
import AdminBlogForm from './AdminBlogForm';
import Loader2 from '../../Loader/Loader2';
import AdminBlogComments from './AdminBlogComments';
import FilterableTable from '../../FilterableTable';
import { useTimedAlert } from '../../../context/AlertProvider';
import { useConfirmAlert } from '../../../context/ConfirmProvider';
import useShowFormAndScroll from '../../../hooks/useShowFormAndScroll';

export default function AdminBlogDetails() {

    // For Scrolling to Blog Form
    const adminBlogForm = useRef(null);
    // const scrollToSection = useCallback((ref)=>{
    //     // window.scrollTo({
    //     // top: ref.current.offsetTop,
    //     // behavior: 'smooth'
    //     // });
    //     ref.current?.scrollIntoView({
    //         behavior: "smooth",
    //         block: "start",
    //     });
    // }, []);

    const [blogSending, setBlogSending] = useState(false);
    const [blogUpdating, setBlogUpdating] = useState(false);
    const [blogEdit, setBlogEdit] = useState(false);
    // const [showForm, setShowForm] = useState(false);
    const [loadingBlog, setLoadingBlog] = useState(true);
    const [blog, setBlog] = useState(null);
    const [updateData, setUpdateData] = useState({});
    const memoizedUpdateData = useMemo(() => updateData, [updateData?._id]);
    const [areAllDeleted, setAreAllDeleted] = useState(false);
    const { showAlert } = useTimedAlert();
    const { confirm } = useConfirmAlert();
    const {showForm, openForm, toggleForm} = useShowFormAndScroll(adminBlogForm);

    //Getting the Blog Details
    const fetchBlog = useCallback(async()=>{
        try {
            const res = await getAdminBlog();
            setBlog(res.data);
        } catch (error) {
            console.error("Error in fetching Blogs details", error);
        } finally {
            setLoadingBlog(false);
        }
    }, []);

    useEffect(() => {
        fetchBlog();
    }, []);

    //Posting New Blog
    const addBlogData = useCallback(async(values)=>{
        try {
            const response = await postBlog(values);
            showAlert(response.data.message, "success");
            fetchBlog();
        } catch (error) {
            const message =
                error.response?.data?.error ||
                error.message ||
                "An unexpected error occurred";
            showAlert(message, "danger");
            console.error("Submission error: ", error);
        } finally {
            setBlogSending(false);
        }
    }, [fetchBlog]);

    //Modifying Blog Details
    const handleBlogEdit = useCallback(async(curBlog)=>{
        setUpdateData(curBlog);
        setBlogEdit(true);
        openForm();
        // setShowForm(true);
        // scrollToSection(adminBlogForm);
    }, []);

    // const handleAddBlogForm = ()=>{
    //     setShowForm(true);
    //     scrollToSection(adminBlogForm);
    // }

    const updateBlogData = useCallback(async(values)=>{
        try {
            for (let [key, valuesId] of values.entries()) {
                if (key === "id"){
                    const response = await updateBlog(valuesId, values);
                    // showAlert("Blog updated", "success");
                    showAlert(response.data.message, "success");
                    setUpdateData({});
                    fetchBlog();
                    setBlogEdit(false);
                }
            }
        } catch (error) {
            const message =
                error.response?.data?.error ||
                error.message ||
                "An unexpected error occurred";
            showAlert(message, "danger");
            console.error("Blog Update error: ", error);
        } finally {
            setBlogUpdating(false);
        }
    }, [fetchBlog]);

    // Status Update
    const [statusUpdating, setStatusUpdating] = useState(false);
    const handleStatus = useCallback(async (blogId, status) => {
        if (statusUpdating) return;
        setStatusUpdating(true);

        const newStatus = status === 1 ? 0 : 1;
        const newData = {
            status: newStatus
        }

        try {
            const response = await updateBlogStatus(blogId, newData);
            showAlert(response.data.message, "success");
            fetchBlog();
        } catch (error) {
            const message =
                error.response?.data?.error ||
                error.message ||
                "An unexpected error occurred";
            showAlert(message, "danger");
            console.error("Error updating status: ", error);
        } finally {
            setStatusUpdating(false);
        }
    }, [fetchBlog, showAlert]);

    // Deleting Blog Details
    const handleBlogDelete = useCallback(async(blogId)=>{
        const confirmed = await confirm("Are you sure you want to delete this blog?");
        if (confirmed) {
            try {
                const res = await deleteBlog(blogId);
                setBlog((prev) => prev.filter((blog) => blog._id !== blogId));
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

    // Deleting All Blogs Details
    const handleBlogDeleteAll = useCallback(async()=>{
        const confirmed = await confirm("Are you sure you want to delete all Blogs Details?");
        if (confirmed) {
            try {
                const res = await deleteAllBlog();
                if (res.status === 200) {
                    setBlog();
                    setAreAllDeleted(true);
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
            key: 'full_name',
            label: 'Name'
        },
        {
            key: 'createdOn',
            label: 'Created On'
        },
        {
            key: 'status',
            label: 'Status',
            filter: false
        },
    ], []);

    const actions = useMemo(() => [
        {
            label: "Edit",
            className: "btn-secondary",
            onClick: (row) => handleBlogEdit(row),
        },
        {
            label: "Delete",
            className: "btn-danger",
            onClick: (row) => handleBlogDelete(row._id),
        },
    ], [handleBlogEdit, handleBlogDelete]);

    const [items, setItems] = useState([]);
    useEffect(()=>{
        if (blog && blog.length>0) {
            const mapped = blog.map(({_id, title, full_name, createdOn, summary, description, blog_image, status}, index)=>({
                index: index+1,
                _id,
                title,
                full_name,
                createdOn,
                summary,
                description,
                blog_image: {
                    url: blog_image?.url || "",
                    path: blog_image?.path || "",
                    // url: `${import.meta.env.VITE_API_KEY}/api/blog/image/${_id}` || "",
                    // contentType: blog_image?.contentType || "No contentType",
                    filename: blog_image?.filename || "No filename",
                },
                status,
            }));
            setItems(mapped);
        }
    }, [blog]);

    const scopedColumns = useMemo(()=>({
        status: (row) => {
            return (
                <td key={row._id}>
                    <button disabled={statusUpdating} className={`btn btn-${row.status === 1 ? "success" : "secondary"}`} onClick={()=>handleStatus(row._id, row.status)}>{row.status === 1 ? "Active" : "Inactive"}</button>
                    <p className="d-none">{row.status === 1 ? "Active" : "Inactive"}</p>
                </td>
            )
        }
    }), [statusUpdating, handleStatus]);

    const expandableRow = useCallback((row)=>(
        <div className="p-2">
            <p className="mb-1"><strong>Title:</strong> {row.title}</p>
            <p className="mb-1"><strong>Blog By:</strong> {row.full_name}</p>
            {/* <p className="mb-1"><strong>Posted image:</strong> </p> */}
            {row.blog_image?.url &&
                <>
                    <p className="mb-1"><strong>Posted image:</strong> </p>
                    <img src={row.blog_image.url} alt={row.blog_image?.filename || 'Blog image'} className="mb-3 admin-desc-img"/>
                </>
            }
            {/* {row.blog_image.contentType !== "No contentType" && <img src={row.blog_image.url} alt={row.blog_image?.filename || 'Blog image'} className="mb-3 admin-desc-img"/>} */}
            <p className="mb-1"><strong>Summary:</strong> {row.summary}</p>
            <p className="mb-1"><strong>Description:</strong> </p>
            <div className="postPage">
                <div className="blogPostContent">
                    {row.description[0] === "<" ?
                        <div dangerouslySetInnerHTML={{ __html: row.description }} />
                        :
                        <p className="mb-1">{row.description}</p>
                    }
                </div>
            </div>
        </div>
    ), []);

  return (
    <>
        <AdminBlogForm adminBlogForm={adminBlogForm} showForm={showForm} toggleForm={toggleForm} blogEdit={blogEdit} setBlogEdit={setBlogEdit} blogUpdating={blogUpdating} setBlogUpdating={setBlogUpdating} blogSending={blogSending} setBlogSending={setBlogSending} addBlogData={addBlogData} updateBlogData={updateBlogData}  updateData={memoizedUpdateData} setUpdateData={setUpdateData}/>
        {loadingBlog ?
            <Loader2 background="transparent" after={false}/>
          :
            <>
                {blog && blog.length !== 0 ?
                    // <section className="blogSidebarArea commonSection">
                        // <div className="container">
                        <div className="sub-container">
                            <div className="singleTesti text-center mb-5">
                                <h2>Posted <img className="testiImg" src="/images/MAKEDREAMSlogo.webp" alt=""/><span>Blog{ blog.length === 1 ? "" : "s" }</span></h2>
                            </div>
                            <div className="">
                            <FilterableTable
                                data={items}
                                columns={columns}
                                defaultItemsPerPage={5}
                                actions={actions}
                                scopedColumns={scopedColumns}
                                expandableRow={expandableRow}
                            />
                            {blog.length === 1 ? null
                              :
                                <div className="clearAll">
                                    <button className="btn btn-danger mt-3" onClick={handleBlogDeleteAll}>Delete All</button>
                                </div>
                            }
                            </div>
                        </div>
                        // </div>
                    // </section>
                  :
                    // <section className="blogSidebarArea commonSection">
                    <div className="sub-container">
                        <div className="singleTesti text-center">
                            <h2>No Blogs <img className="testiImg" src="/images/MAKEDREAMSlogo.webp" alt=""/><span>Added</span></h2>
                        </div>
                    </div>
                    // </section>
                }
                {/* <section className="blogSidebarArea commonSection">
                    <div className="singleTesti text-center">
                        <button type="submit" className="add-button" onClick={handleAddBlogForm}>Add Blog</button>
                    </div>
                </section> */}
            </>
        }
        <AdminBlogComments areAllDeleted={areAllDeleted}/>
        {/* {showForm && */}
        {/* } */}
    </>
  )
};