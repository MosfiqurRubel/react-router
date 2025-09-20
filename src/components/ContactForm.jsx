import React from "react";

const ContactForm = () => {
  return (
    <form className="flex flex-col space-y-4">
      <input type="text" placeholder="Name" />
      <input type="email" placeholder="Email" />
      <textarea placeholder="message"></textarea>
      <button
        type="submit"
        className="bg-sky-500 text-white text-base py-2 px-5 border-none outline-none cursor-pointer rounded-4xl"
      >
        Submit
      </button>
    </form>
  );
};

export default ContactForm;
