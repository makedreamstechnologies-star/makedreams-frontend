import { useCallback, useEffect, useMemo, useState } from "react";

export default function useLoadMore(data = [], count = 4) {

    const [visibleCount, setVisibleCount] = useState(count);

    useEffect(() => {
        setVisibleCount(count);
    }, [data, count]);

    const visibleData = useMemo(()=>data.slice(0, visibleCount), [data, visibleCount]);

    const handleLoadMore = useCallback(()=>{
        setVisibleCount(prev => prev + count);
    }, [count]);

    const hasMore = visibleData.length < data.length

  return { visibleData, handleLoadMore, hasMore }
}
