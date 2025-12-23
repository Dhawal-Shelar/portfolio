import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import Alert from "./Alert";
import { Particles } from "../components/Particles";

const Contact = () => {
  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const [isLoading, setIsloading] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [alertType, setAlertType] = useState("success");
  const [alertMessage, setAlertMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsloading(true);

    try{
    console.log(formData);
    await emailjs.send("service_ew3in0t", "template_3jebrhu", {
      from_name: formData.name,
      to_name: "Dhawal",
      from_email: formData.email,
      to_email: 'dhavalshelar20dec@gmail.com',
      message: formData.message,
    }, 'g63p463Lj1E7aM0P7');
      setIsloading(false);
      setAlertType("success");
      setAlertMessage("Thank you. I will get back to you as soon as possible.");
      setShowAlert(true);
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => {
        setShowAlert(false);
      }, 5000);

    }catch(error){
      setIsloading(false);
      console.log(error);
      setAlertType("danger");
      setAlertMessage("Ahh, something went wrong. Please try again.");
      setShowAlert(true);
      setTimeout(() => {
        setShowAlert(false);
      }, 5000);

    }
  };

  return (
    <section className="relative flex items-center c-space section-spacing">
      <Particles 
      className="absolute inset-0 -z-50"
      quantity={100}
      ease={80}
      color={"#fffff"}
      refresh />
      {showAlert && <Alert type={alertType} text={alertMessage} />}
      <div className="flex flex-col items-center justify-center max-w-md p-5 mx-auto border border-white/10 rounded-2xl bg-primary w-full">
        
        <div className="flex flex-col items-start w-full gap-5 mb-10">
          <h2 className="text-heading">Let’s Talk About Your Project</h2>
          <p className="font-normal text-neutral-400">
            Your idea. My code. Real results.
          </p>
        </div>

        <form className="w-full" onSubmit={handleSubmit}>
          <div className="mb-5">
            <label htmlFor="name" className="field-label">
              Full Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              className="field-input field-input-focus"
              placeholder="John Doe"
              required
              autoComplete="name"
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          <div className="mb-5">
            <label htmlFor="email" className="field-label">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              className="field-input field-input-focus"
              placeholder="john@example.com"
              required
              autoComplete="email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="mb-5">
            <label htmlFor="message" className="field-label">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows="4"
              className="field-input field-input-focus"
              placeholder="Share your thoughts..."
              required
              value={formData.message}
              onChange={handleChange}
            />
          </div>

          <button
            type="submit"
            className="w-full px-4 py-3 text-lg rounded-md bg-radial from-lavender to-royal hover-animation"
          >
            {!isLoading ? "Send Message" : "Sending..."}
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;

//email js reference: service_ew3in0t
//template_3jebrhu
