import { useNavigate, useRouteError } from "react-router-dom";

const Error = () => {
  const error = useRouteError();
  const navigate = useNavigate();
  return (
    <div className="text-center">
      <h2 className="text-3xl font-medium text-gray-800">An error occured.</h2>
      <p className="mt-1 text-gray-500">{error.message}</p>
      <button
        onClick={() => navigate("/")}
        className="mt-6 bg-sky-500 text-white text-base py-2 px-5 border-none outline-none cursor-pointer rounded-4xl"
      >
        Go Back Home
      </button>
    </div>
  );
};

export default Error;
