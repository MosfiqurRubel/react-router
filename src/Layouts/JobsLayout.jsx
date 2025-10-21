import { Outlet } from "react-router-dom";

const JobsLayout = () => {
  return (
    <div>
      <h2 className="text-3xl font-medium">Job Openings</h2>
      <p className="mt-1 text-gray-500">
        List of current job opening in our company.
      </p>
      <Outlet />
    </div>
  );
};

export default JobsLayout;
