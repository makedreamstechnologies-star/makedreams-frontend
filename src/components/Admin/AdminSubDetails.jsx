import { useEffect, useState } from 'react'
import { getSubs } from '../../api/databaseApi/subscribeApi';
import Loader2 from '../Loader/Loader2';

export default function AdminSubDetails() {

    const [loadingSub, setLoadingSub] = useState(true);
    const [subscribers, setSubscribers] = useState(null);

    // Getting the subscribers Details
    useEffect(() => {
        async function fetchSubscribers() {
            try {
                const res = await getSubs();
                setSubscribers(res.data);
            } catch (error) {
                console.error("Error while fetching Subscribers details: ", error);
            } finally {
                setLoadingSub(false);
            }
        }
        fetchSubscribers();
    }, []);

    //Downloading Subscribes emails
    // const downloadSubEmail = async()=>{
    //     try {
    //         const response = await getEmailsSub();
    //         const url = window.URL.createObjectURL(new Blob([response.data]));
    //         const link = document.createElement('a');
    //         link.href = url;
    //         link.setAttribute('download', 'subscribers.csv');
    //         document.body.appendChild(link);
    //         link.click();
    //         document.body.removeChild(link);
    //     } catch (error) {
    //         console.error('Error downloading subscribers emails: ', error);
    //     }
    // }

  return (
    <>
        {loadingSub ?
            <Loader2 background="transparent" after={false}/>
          :
            <>
                {subscribers && subscribers.length !== 0 ? 
                    // <section className="blogSidebarArea commonSection">
                    <div className="singleTesti text-center mb-5">
                        <h2>{subscribers.length} {subscribers.length === 1 ? "Person" : "People"} Subscribed <img className="testiImg" src="/images/MAKEDREAMSlogo.webp" alt=""/><span>To The Newsletter</span></h2>
                    </div>
                    // </section>
                  :
                    // <section className="blogSidebarArea commonSection">
                    <div className="singleTesti text-center">
                        <h2>No New <img className="testiImg" src="/images/MAKEDREAMSlogo.webp" alt=""/><span>Subscribers</span></h2>
                    </div>
                    // </section>
                }
            </>
        }
    </>
  )
};