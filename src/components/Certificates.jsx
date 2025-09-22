import React from "react";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";

import "react-vertical-timeline-component/style.min.css";

import { styles } from "../styles";
import { certificates } from "../constants";
import { SectionWrapper } from "../hoc";

const CertificateCard = ({ certificate }) => {
  return (
      <VerticalTimelineElement
        contentStyle={{
          background: "#FFFFFF",
          color: "#FFFFFF",
        }}
        contentArrowStyle={{ borderRight: "7px solid  #232631" }}
        date={certificate.date}
        iconStyle={{ background: certificate.iconBg }}
        icon={
          <div className='flex justify-center items-center w-full h-full'>
            <img
              src={certificate.icon}
              alt={certificate.company_name}
              className='w-[60%] h-[60%] object-contain'
            />
          </div>
        }
      >
      <div>
        <h3 className='text-black text-2xl font-bold'>{certificate.title}</h3>
        <p
          className='text-slate-800 text-xl font-semibold'
          style={{ margin: 0 }}
        >
          {certificate.company_name}
        </p>
      </div>

      <ul className='mt-5 list-disc ml-5 space-y-2'>
        {certificate.points.map((point, index) => (
          <li
            key={`certificate-point-${index}`}
            className='text-slate-800 text-[14px] pl-1 tracking-wider'
          >
            {point}
          </li>
        ))}
      </ul>
    </VerticalTimelineElement>
  );
};

const Certificates = () => {
  return (
    <>
      <div>
        <p className={`${styles.sectionSubText} text-center`}>
          My Certificates
        </p>
        <h2 className={`${styles.sectionHeadText} text-center`}>
          Certificates.
        </h2>
      </div>

      <div className='mt-20 flex flex-col'>
        <VerticalTimeline>
          {certificates.map((certificate, index) => (
            <CertificateCard
              key={`certificate-${index}`}
              certificate={certificate}
            />
          ))}
        </VerticalTimeline>
      </div>
    </>
  );
};

export default SectionWrapper(Certificates, "certificates");