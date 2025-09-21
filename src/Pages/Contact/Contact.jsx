import React from "react";
import { useForm } from "react-hook-form";
import { SiGooglemaps } from "react-icons/si";

const Contact = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log("Form Data:", data);
    alert("Message sent successfully!");
  };

  return (
    <div>
      <h1 className="text-3xl font-bold">Contact</h1>
      <p className="border-4 w-20 border-[#ffc060] mt-3 mb-10"></p>
      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Name & Email side by side */}
        <div className="flex gap-8 mb-10">
          {/* Name */}
          <div className="flex flex-col flex-1">
            <label>Name:</label>
            <input
              type="text"
              {...register("name", { required: "Name is required" })}
              className="form-control border rounded-2xl h-10 p-5"
            />
            {errors.name && (
              <p style={{ color: "red" }}>{errors.name.message}</p>
            )}
          </div>

          {/* Email */}
          <div className="flex flex-col flex-1">
            <label>Email:</label>
            <input
              type="email"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^\S+@\S+$/i,
                  message: "Invalid email address",
                },
              })}
              className="form-control border rounded-2xl h-10 p-5"
            />
            {errors.email && (
              <p style={{ color: "red" }}>{errors.email.message}</p>
            )}
          </div>
        </div>

        {/* Message */}
        <div className="flex flex-col gap-5 mb-10">
          <label>Message:</label>
          <textarea
            {...register("message", { required: "Message is required" })}
            rows="5"
            className="form-control border rounded-2xl h-40 p-5"
          />
          {errors.message && (
            <p style={{ color: "red" }}>{errors.message.message}</p>
          )}
        </div>

        {/* Submit */}
        <button
          type="submit"
          style={{
            backgroundColor: "#FFD700", // light golden
            color: "black",
            padding: "12px 25px",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Send Message
        </button>
      </form>

      {/* Google Map Section */}
      <div style={{ marginTop: "40px", textAlign: "center" }}>
        <h3
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "10px",
          }}
        >
          <SiGooglemaps size={24} /> Our Location
        </h3>
        <iframe
          title="Google Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.902643699036!2d90.39121541543166!3d23.750885594653334!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755bf567de4b73d%3A0x35a1bff2d36f0f1a!2sDhaka!5e0!3m2!1sen!2sbd!4v1632123456789!5m2!1sen!2sbd"
          width="100%"
          height="300"
          style={{ border: "0", borderRadius: "10px", marginTop: "15px" }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </div>
    </div>
  );
};

export default Contact;
