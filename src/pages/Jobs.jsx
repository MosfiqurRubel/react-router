import { Link, useLoaderData } from "react-router-dom";

const Jobs = () => {
  const jobsData = useLoaderData();
  return (
    <div className="grid grid-cols-3 grid-rows-3 gap-4 mt-6">
      {jobsData.map((job) => {
        return (
          <Link
            key={job.id}
            to={job.id.toString()}
            className="flex flex-col bg-white border border-gray-200 shadow-2xs rounded-xl p-4 md:p-5 hover:shadow-lg transition"
          >
            <h4 className="text-lg font-bold text-gray-800">{job.title}</h4>
            <p className="mt-1 text-gray-500">{job.location}</p>
          </Link>
        );
      })}
    </div>
  );
};

export default Jobs;

export const jobsLoader = async () => {
  const res = await fetch("http://localhost:5000/jobs");
  if (!res.ok) {
    throw Error("Could not found job list");
  }
  return res.json();
};
