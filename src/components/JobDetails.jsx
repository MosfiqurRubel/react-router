import { useLoaderData } from "react-router-dom";

const JobDetails = () => {
  const jobDetails = useLoaderData();
  const copyJobDetails = [
    {
      label: "Job Title",
      value: jobDetails.title,
    },
    {
      label: "Job Salary",
      value: jobDetails.salary,
    },
    {
      label: "Job Location",
      value: jobDetails.location,
    },
  ];
  return (
    <div className="space-y-6 mt-6">
      <ul class="flex flex-col">
        {copyJobDetails.map((item, index) => (
          <li
            key={index}
            class="py-3 px-4 text-sm bg-white border border-gray-200 text-gray-800 -mt-px first:rounded-t-lg first:mt-0 last:rounded-b-lg"
          >
            <div className="flex gap-3">
              <label className="font-medium">{item.label} :</label>
              <span className="text-gray-800">{item.value}</span>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-1 text-gray-500">
        <label className="font-medium text-gray-800">Job Description: </label>
        Are you passionate about creating exciting and user friendly websites?
        We are looking for a friendly and talented web developer to join our
        vibrant team! In this role, you will collaborate closely with designers
        and other developers to bring innovative web solutions to life. Your
        expertise will play a crucial role in enhancing our online presence and
        creating engaging user experiences.
      </p>
      <button
        type="button"
        class="py-3 px-4 inline-flex items-center gap-x-2 text-sm font-medium rounded-lg border border-transparent bg-teal-500 text-white cursor-pointer hover:bg-teal-600 focus:outline-hidden focus:bg-teal-600 disabled:opacity-50 disabled:pointer-events-none"
      >
        Apply Now
      </button>
    </div>
  );
};

export default JobDetails;

export const jobDetailsLoader = async ({ params }) => {
  const { id } = params;
  const res = await fetch("http://localhost:5000/jobs/" + id);
  if (!res.ok) {
    throw Error("Could not found job details");
  }
  return res.json();
};
