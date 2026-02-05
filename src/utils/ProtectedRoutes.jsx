import { useEffect, useState } from 'react'
import { Navigate, Outlet } from 'react-router-dom';
import Loader from '../components/Loader/Loader';
import { getAdminUser } from '../api/databaseApi/adminUserInfoApi';

export default function ProtectedRoutes() {

  const [verified, setVerified] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchAdminUser = async()=>{
    try {
      const res = await getAdminUser();
      setVerified(res.data?.verified);
    } catch (error) {
      console.error("Error: ", error.response.data.message);
      setVerified(false);
    }
      finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchAdminUser();
  }, []);

  if (loading) {
    return <Loader/>
  }

  return verified ? <Outlet/> : <Navigate to="/admin/login"/>
}