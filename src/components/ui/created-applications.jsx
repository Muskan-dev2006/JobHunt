import React from 'react'
import useFetch from '@/hooks/use-fetch';
import {useUser} from "@clerk/clerk-react";
import { getApplications } from "@/api/apiApplications";
import { BarLoader } from 'react-spinners';
import ApplicationCard from './application-card';
import { useEffect } from 'react';
const CreatedApplications = () => {
  const {user} = useUser();
    const{
    loading: loadingApplications,
    data: applications,
    fn: fnApplications,
  } = useFetch(getApplications, {
    user_id:user.id,
  });
  useEffect(() => {
    fnApplications();
  },[]);
  if(loadingApplications){
    return <BarLoader className="mb-4" width={"100"} color="#36d7b7"/>
  }

    return (
    <div className="flex flex-col gap-2">
        {applications?.map((application)=>{
            return (
              <ApplicationCard key={application.id} application={application} isCandidate/>
            );   
        })}        
    </div>
  );
};

export default CreatedApplications;