import { Outlet } from 'react-router-dom';
import ScrollToTop from '../ScrollToTop';
import AdminFooter from './AdminFooter';
import AdminSubDetails from './AdminSubDetails';
import BactToTop from '../BactToTop';
import { updatedTitle } from '../TitleFunction';
import AdminHeader from './AdminHeader';
import { usePageLoader } from '../../hooks/usePageLoader';
import Loader2 from '../Loader/Loader';

export default function Admin() {

    // usePageLoader();

    updatedTitle();

  return (
    <>
        {/* <Loader2/> */}
        <div className="boxWrapper" >
            <ScrollToTop/>
            <AdminHeader/>
            <section className="breadCrumArea">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12 col-sm-12 col-xs-12 text-center">
                            <h1>Admin</h1>
                        </div>
                    </div>
                </div>
            </section>
            <section className="blogSidebarArea commonSection">
                <div className="container">
                    <Outlet/>
                    <AdminSubDetails/>
                </div>
            </section>
            <AdminFooter/>
            <BactToTop/>
        </div>
    </>
  );
}