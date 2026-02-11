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

  return (
    <>
        {loadingSub ?
            <Loader2 background="transparent" after={false}/>
          :
            <>
                {subscribers && subscribers.length !== 0 ?
                    <h2>{subscribers.length} {subscribers.length === 1 ? "Person" : "People"} Subscribed To The Newsletter</h2>

                    // <div className="singleTesti text-center mb-5">
                    //     <h2>{subscribers.length} {subscribers.length === 1 ? "Person" : "People"} Subscribed <img className="testiImg" src="/images/MAKEDREAMSlogo.webp" alt=""/><span>To The Newsletter</span></h2>
                    // </div>
                    :
                    <h2>No New Subscribers</h2>

                    // <div className="singleTesti text-center">
                    //     <h2>No New Subscribers</h2>
                    // </div>
                }
            </>
        }
    </>
  )
};