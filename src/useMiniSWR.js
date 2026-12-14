import {useState,useEffect} from 'react';
const cache={}
export function useMiniSWR(url){
    const [data,setData]=useState(cache[url] || null);
    const [loading,setLoading]=useState(!cache[url]);
    const [error,setError]=useState(null);
    useEffect(()=>{
        if(!url) return;

        if(!cache[url]){
            setData(null);
            setLoading(true);
        }
        else{
            setData(cache[url]);
            setLoading(false);
        }
        setError(null);
        fetch(url).then((res)=>{if(!res.ok) throw new Error('Network error')
            return res.json();
        }).then((data)=>{
            cache[url]=data;
            setData(data);
            setLoading(false);
        }).catch((err)=>{setError(err);
            setLoading(false);
        })
    },[url]);
    return {data,loading,error};
}