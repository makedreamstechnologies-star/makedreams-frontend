import { usePageLoader } from "../../hooks/usePageLoader";

export default function Loader() {

  usePageLoader();

  return (
    <div className="loaderWrap">
        <div id='loader'>
            <div className='diamond'></div>
            <div className='diamond'></div>
            <div className='diamond'></div>
        </div>
    </div>
  )
}