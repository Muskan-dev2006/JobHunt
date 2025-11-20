
import {Boxes, BriefcaseBusiness, Download, School} from "lucide-react"
import {Card ,CardHeader, CardTitle,CardContent, CardFooter } from "./card";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import useFetch from "@/hooks/use-fetch";
import { updateApplicationStatus } from "@/api/apiApplications";
import { BarLoader } from "react-spinners";
const ApplicationCard = ({application, isCandidate = false}) => {
    const handleDownload = () => {
        const link = document.createElement("a");
        link.href = application?.resume;
        link.target = "_blank";
        link.click();
    };
    
const { loading: loadingHiringStatus, fn: fnHiringStatus } = useFetch(
  updateApplicationStatus
);
  const handleStatusChange = (status) => {
    console.log("DEBUG → status", status);
  console.log("DEBUG → application.id", application.id);
  console.log("DEBUG → application.job_id", application.job_id);

    fnHiringStatus({
      job_id: application.job_id,
      application_id: application.id,   // important for identifying row
      status,
    }).then((res) => {
    console.log("DEBUG → update response:", res);
    });
  };
  return (
    <Card>
        <CardHeader>
            <CardTitle className="flex justify-between font-bold">
                {isCandidate?
                `${application?.job?.title} at ${application?.job?.company.name}`:application?.name}
                <Download
                size={18}
                className="bg-white text-black rouded-full h-8 w-8 p-1.5 cursor-pointer"
                onClick={handleDownload}
                />
            </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4 flex-1">
            <div className="flex flex-col md:flex-row justify-between">
                <div className="flex gap-2 items-center">
                    <BriefcaseBusiness size={15}/>{application?.experience} years of experience
                </div>
                <div className="flex gap-2 items-center">
                    <School size={15}/>{application?.education}
                </div>
                <div className="flex gap-2 items-center">
                    <Boxes size={15}/>{application?.skills}
                </div>
            </div>

        </CardContent>
        <hr/>
        <CardFooter className="flex justify-between">
            <span>{new Date(application?.created_at).toLocaleString()}</span>
            {isCandidate ?(<span className="capitalize font-bold">Status:{application?.status}</span>) :(
            <Select
            onValueChange={handleStatusChange}
            defaultValue={application.status}
          >
            <SelectTrigger className="w-52">
              <SelectValue placeholder="Application Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="applied">Applied</SelectItem>
              <SelectItem value="interviewing">Interviewing</SelectItem>
              <SelectItem value="hired">Hired</SelectItem>
              <SelectItem value="rejected">Rejected</SelectItem>
            </SelectContent>
          </Select>
            )}
        </CardFooter>
    </Card>
  );
};

export default ApplicationCard;