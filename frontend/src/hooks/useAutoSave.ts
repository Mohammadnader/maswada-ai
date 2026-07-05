import { useEffect, useState } from "react";
import type { AutoSaveStatus,Note } from "@/types";
type Props={
    note:Note|null
    userEdited:boolean
    handleSave:()=>void
}
 function useAutoSave({note,userEdited,handleSave}:Props){
    const [autoSaveStatus,setAutoSaveStatus]=useState<AutoSaveStatus>("initial");

  useEffect(()=>{
    if(!note||!userEdited) return
    const timeoutId=setTimeout(async ()=>{
        setAutoSaveStatus("saving");
     handleSave()
     setAutoSaveStatus("saved");
    },2000);
    return ()=>clearTimeout(timeoutId);

  },[note?.title,note?.content,handleSave,userEdited])
  return{autoSaveStatus,setAutoSaveStatus}


}
export default useAutoSave;