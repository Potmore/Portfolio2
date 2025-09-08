"use client";
import React, { useTransition, useState } from "react";
import Image from "next/image";
import TabButton from "./TabButton";

const TAB_DATA = [
  {
    title: "Skills",
    id: "skills",
    content: (
      <div className="space-y-6">
        <div>
          <h4 className="text-xl font-semibold mb-3">Technical Skills</h4>
          <ul className="list-disc pl-6 space-y-2 text-gray-300">
            <li>Cloud Computing (AWS S3, RDS, EC2, DynamoDB)</li>
            <li>Front-end Development (React, Vue.js, HTML, CSS, TypeScript)</li>
            <li>Back-end Development (Java Spring Boot, PHP, Node.js)</li>
            <li>Database Management (MySQL, Amazon RDS, Aurora)</li>
            <li>API Development (Postman, Swagger)</li>
            <li>Graphic Design (Adobe Photoshop, Illustrator, InDesign)</li>
          </ul>
        </div>
        <div>
          <h4 className="text-xl font-semibold mb-3">Soft Skills</h4>
          <ul className="list-disc pl-6 space-y-2 text-gray-300">
            <li>Strong written and verbal communication</li>
            <li>Problem-solving & critical thinking</li>
            <li>Cross-functional team collaboration</li>
            <li>Client communication & project management</li>
            <li>Active listening & empathy</li>
          </ul>
        </div>
      </div>
    ),
  },
  {
    title: "Education",
    id: "education",
    content: (
      <ul className="list-disc pl-6 space-y-4 text-gray-300">
        <li>
          <strong className="text-white">BSc. Information Technology</strong> – 2nd Class Lower
          <br />
          <span className="text-sm">Dedan Kimathi University of Technology (2020–2024)</span>
        </li>
        <li>
          <strong className="text-white">Kenya Certificate of Secondary Education</strong> – B+
          <br />
          <span className="text-sm">Mangu High School (2016–2019)</span>
        </li>
      </ul>
    ),
  },
  {
    title: "Certifications",
    id: "certifications",
    content: (
      <ul className="list-disc pl-6 space-y-4 text-gray-300">
        <li>
          <strong className="text-white">AWS Cloud Practitioner</strong>
          <br />
          <span className="text-sm">AWS re/Start Program (May–Aug 2024)</span>
          <br />
          <span className="text-xs text-gray-400">Validation No: e8577064cc2b47b9bdde17b43800c4a2</span>
        </li>
        <li>
          <strong className="text-white">BPO Contact Centre Work Training</strong>
          <br />
          <span className="text-sm">Emobilis (Sept 22 – Oct 15, 2024)</span>
        </li>
      </ul>
    ),
  },
];

const AboutSection = () => {
  const [tab, setTab] = useState("skills");
  const [isPending, startTransition] = useTransition();

  const handleTabChange = (id) => {
    startTransition(() => {
      setTab(id);
    });
  };

  return (
    <section className="text-white bg-[#0b0b0b] py-16 px-6 lg:px-24" id="about">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        {/* Left - Image */}
        <div className="flex justify-center">
          <Image
            src="/images/About3.jpeg"
            width={450}
            height={450}
            alt="Patrick Kariuki Mbuguah"
            className="rounded-2xl shadow-lg object-cover"
          />
        </div>

        {/* Right - Text */}
        <div className="space-y-6">
          <h2 className="text-5xl font-extrabold text-white mb-6">About Me</h2>

          <p className="text-lg leading-relaxed text-gray-300">
            I am a highly motivated IT graduate with expertise in full-stack development, cloud computing, 
            and API integrations. I have hands-on experience with Java Spring Boot, Vue.js, React, PHP, 
            MySQL, and AWS services. As an AWS Certified Cloud Practitioner, I understand cloud architecture, 
            security, and scalable solution design.
          </p>

          <p className="text-lg leading-relaxed text-gray-300">
            Passionate about building efficient, user-friendly systems, I thrive in collaborative environments 
            and adapt quickly to new technologies. My experience spans from developing complex web applications 
            to providing comprehensive graphic design services for businesses across Kenya.
          </p>

          <p className="text-lg leading-relaxed text-gray-300">
            My training in customer service and Business Process Outsourcing (BPO) enhances my ability to 
            communicate effectively and manage client expectations in tech-driven roles, combining technical 
            expertise with strong interpersonal skills.
          </p>

          {/* Tabs */}
          <div className="flex gap-4 mt-8 flex-wrap">
            <TabButton selectTab={() => handleTabChange("skills")} active={tab === "skills"}>
              Skills
            </TabButton>
            <TabButton selectTab={() => handleTabChange("education")} active={tab === "education"}>
              Education
            </TabButton>
            <TabButton selectTab={() => handleTabChange("certifications")} active={tab === "certifications"}>
              Certifications
            </TabButton>
          </div>

          {/* Tab Content */}
          <div className="mt-10 bg-[#111] p-6 rounded-xl shadow-lg">
            {TAB_DATA.find((t) => t.id === tab)?.content}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
