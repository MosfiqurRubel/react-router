import React, { Fragment } from "react";
import { useNavigate } from "react-router-dom";

const Contact = () => {
  const navigate = useNavigate();
  return (
    <Fragment>
      <h2 className="text-3xl font-medium text-center">Contact page</h2>
      <div className="flex items-center justify-center p-5 gap-4">
        <button
          onClick={() => navigate("info")}
          className="bg-sky-500 text-white text-base py-2 px-5 border-none outline-none cursor-pointer rounded-4xl"
        >
          Contact Info
        </button>
        <button
          onClick={() => navigate("form")}
          className="bg-sky-500 text-white text-base py-2 px-5 border-none outline-none cursor-pointer rounded-4xl"
        >
          Contact Form
        </button>
      </div>
    </Fragment>
  );
};

export default Contact;
