"use client";
import React, { useState, useRef } from "react";
import ProjectCard from "./ProjectCard";
import ProjectTag from "./ProjectTag";
import { motion, useInView } from "framer-motion";

const projectsData = [
  {
    id: 1,
    title: "GN Solutions Website",
    description: "A modern React website providing company information and services for GN Solutions, with direct customer contact features and enhanced online visibility.",
    image: "/images/projects/gn.png",
    tag: ["All", "Web"],
    gitUrl: "https://github.com/Potmore",
    previewUrl: "https://gn-solution-tech.vercel.app/",
  },
  {
    id: 2,
    title: "Rescue Lane Towing",
    description: "Full-featured towing service website with React TypeScript, SEO optimization, responsive design, and dynamic blog pages for enhanced user experience across Kenya.",
    image: "/images/projects/rescue.png",
    tag: ["All", "Web"],
    gitUrl: "https://github.com/Potmore",
    previewUrl: "https://rescuelanetowing.co.ke/",
  },
  {
    id: 3,
    title: "Firm Unity Sacco",
    description: "Interactive Vue.js website with seamless user onboarding, document submission system, and dynamic content management for financial services.",
    image: "/images/projects/firm.png",
    tag: ["All", "Web"],
    gitUrl: "https://github.com/Potmore",
    previewUrl: "https://firmunity.co.ke/",
  },
  {
    id: 4,
    title: "AWS Cloud Infrastructure",
    description: "Designed and implemented fully elastic Apache Web Server solution using VPC, load balancers, auto-scaling, and comprehensive security configurations.",
    image: "/images/projects/aws.jpg",
    tag: ["All", "Cloud"],
    gitUrl: "https://github.com/Potmore",
    previewUrl: "#",
  },
  {
    id: 5,
    title: "Smart Applications Integration",
    description: "Java Spring Boot applications for healthcare claims settlement between hospitals and insurance companies using REST APIs and Swagger documentation.",
    image: "/images/projects/java.jpeg",
    tag: ["All", "Backend"],
    gitUrl: "https://github.com/Potmore",
    previewUrl: "#",
  },
  {
    id: 6,
    title: "Graphic Design Portfolio",
    description: "Comprehensive brand identity packages, promotional materials, and marketing collateral for small businesses and startups across Kenya.",
    image: "/images/projects/design.png",
    tag: ["All", "Design"],
    gitUrl: "#",
    previewUrl: "https://drive.google.com/drive/folders/1ivg9Oh0CIpN2QwWnEuLMxXyodenFZPiM?usp=sharing",
  },
];

const ProjectsSection = () => {
  const [tag, setTag] = useState("All");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const handleTagChange = (newTag) => {
    setTag(newTag);
  };

  const filteredProjects = projectsData.filter((project) =>
    project.tag.includes(tag)
  );

  const cardVariants = {
    initial: { y: 50, opacity: 0 },
    animate: { y: 0, opacity: 1 },
  };

  return (
    <section id="projects">
      <h2 className="text-center text-4xl font-bold text-white mt-4 mb-8 md:mb-12">
        My Projects
      </h2>
      <div className="text-white flex flex-row justify-center items-center gap-2 py-6">
        <ProjectTag
          onClick={handleTagChange}
          name="All"
          isSelected={tag === "All"}
        />
        <ProjectTag
          onClick={handleTagChange}
          name="Web"
          isSelected={tag === "Web"}
        />
        <ProjectTag
          onClick={handleTagChange}
          name="Cloud"
          isSelected={tag === "Cloud"}
        />
        <ProjectTag
          onClick={handleTagChange}
          name="Backend"
          isSelected={tag === "Backend"}
        />
        <ProjectTag
          onClick={handleTagChange}
          name="Design"
          isSelected={tag === "Design"}
        />
      </div>
      <ul ref={ref} className="grid md:grid-cols-3 gap-8 md:gap-12">
        {filteredProjects.map((project, index) => (
          <motion.li
            key={index}
            variants={cardVariants}
            initial="initial"
            animate={isInView ? "animate" : "initial"}
            transition={{ duration: 0.3, delay: index * 0.4 }}
          >
            <ProjectCard
              key={project.id}
              title={project.title}
              description={project.description}
              imgUrl={project.image}
              gitUrl={project.gitUrl}
              previewUrl={project.previewUrl}
            />
          </motion.li>
        ))}
      </ul>
    </section>
  );
};

export default ProjectsSection;