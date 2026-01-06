import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export const title =(newTitle)=>{
  return (document.title = newTitle)
}

export const updatedTitle =()=>{
  const location = useLocation();

  const capitalizeFirstLetter = (str) => {
    const spaced = str.replace(/([a-z])([A-Z])/g, '$1 $2');
    return spaced[0].toUpperCase() + spaced.slice(1);
  }

  useEffect(()=>{
    // const path = location.pathname;
    let path = location.pathname;
    if (path !== '/' && path.endsWith('/')) {
      path = path.slice(0, -1);
    }

    const segments = path.split('/').filter(Boolean);

    // if (segments.length === 0) {
    //   title("Makedreams Technologies");
    // } else if (segments[0] === "admin" && segments.length ===) {
    //   const lastSegment = decodeURIComponent(path.split('/').pop());
    //   title(`${capitalizeFirstLetter(lastSegment)} | Admin | Makedreams Technologies`);
    // } else {
    //   const splitTitle =  path.split("/").pop();
    //   const updatedTitle = splitTitle.replace(/%20/g, " ");
    //   title(`${capitalizeFirstLetter(updatedTitle)} | Makedreams Technologies`);
    // }

    if (segments.length === 0) {
      title('Makedreams Technologies');
    } else if (segments[0] === 'admin' && segments.length === 2) {
      const lastSegment = decodeURIComponent(segments[1]);
      title(`${capitalizeFirstLetter(lastSegment)} | Admin | Makedreams Technologies`);
    } else if (segments.length === 1) {
        const lastSegment = decodeURIComponent(segments[segments.length - 1]);
        title(`${capitalizeFirstLetter(lastSegment.replaceAll("-", " "))} | Makedreams Technologies`);
    } else if (segments.length === 2) {
      title(`${capitalizeFirstLetter(decodeURIComponent(segments[1]).replaceAll("-", " "))} | ${capitalizeFirstLetter(segments[0])} | Makedreams Technologies`);
    } else {
      title(`${capitalizeFirstLetter(decodeURIComponent(segments[2]).replaceAll("-", " "))} | ${capitalizeFirstLetter(segments[1])} | ${capitalizeFirstLetter(segments[0])} | Makedreams Technologies`);
    }
  }, [location.pathname]);
}