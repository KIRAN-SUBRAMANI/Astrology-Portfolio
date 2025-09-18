import React from 'react';
import './ContactInfo.css'; // Import the CSS
import { GoLocation } from "react-icons/go";
import { MdOutlineMail } from "react-icons/md";
import { FiPhone } from "react-icons/fi";
import { MdEmail } from "react-icons/md";


const ContactInfo = () => {
  return (
    <div className="contact-info-container">
      <div className="info-box">
        <div className="icon-circle">
          <GoLocation />
        </div>
        <p>
          <strong>Address:</strong><br />
        xyz <br />
        </p>
      </div>

      <div className="info-box">
        <div className="icon-circle">
          <FiPhone />

        </div>
        <p>
          <strong>Phone:</strong> <br />
          <a href="tel:xyz">xyz </a>
        </p>
      </div>

      <div className="info-box">
        <div className="icon-circle">
          <MdEmail />


        </div>
        <p>
          <strong>Email:</strong> <br />
          <a href="mailto:email@gmail.com">email@gmail.com</a>
        </p>
      </div>
    </div>
  );
};

export default ContactInfo;
