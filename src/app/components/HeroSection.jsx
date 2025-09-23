"use client";
import React from "react";
import Image from "next/image";
import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";
import Link from "next/link";

const HeroSection = () => {
  return (
    <section className="lg:py-16">
      <div className="grid grid-cols-1 sm:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="col-span-8 place-self-center text-center sm:text-left justify-self-start"
        >
          <h1 className="text-white mb-4 text-4xl sm:text-5xl lg:text-8xl lg:leading-normal font-extrabold">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">
              Hello, I&apos;m {" "}
            </span>
            <br></br>
            <TypeAnimation
              sequence={[
                "Patrick",
                1000,
                "Full Stack Developer",
                1000,
                "Cloud Engineer",
                1000,
                "Graphic Designer",
                1000,
                "AWS Certified",
                1000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              className="text-white"
            />
          </h1>
          <p className="text-[#ADB7BE] text-base sm:text-lg mb-6 lg:text-xl">
            I am a highly motivated IT graduate with expertise in full-stack development, 
            cloud computing, and API integrations. Passionate about building efficient, 
            user-friendly systems while leveraging AWS cloud services to create scalable solutions.
          </p>
          <div>
            <Link
              href="/#contact"
              className="px-6 inline-block py-3 w-full sm:w-fit rounded-full mr-4 bg-gradient-to-br from-blue-500 to-purple-500 hover:bg-slate-200 text-white transition-all duration-300"
            >
              Hire Me
            </Link>
            <Link
              href="/Patrick_Kariuki_Mbuguah_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-1 inline-block py-1 w-full sm:w-fit rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 hover:bg-slate-800 text-white mt-3 transition-all duration-300"
            >
              <span className="block bg-[#121212] hover:bg-slate-800 rounded-full px-5 py-2 transition-all duration-300">
                Download CV
              </span>
            </Link>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="col-span-4 place-self-center mt-4 lg:mt-0"
        >
          <div className="relative w-[250px] h-[250px] lg:w-[400px] lg:h-[400px]">
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-gray-800 via-gray-700 to-black opacity-50 blur-2xl"></div>
            <Image
              src="/images/ph2.jpg"
              alt="Patrick Kariuki Mbuguah"
              className="relative z-10 rounded-2xl object-cover"
              width={400}
              height={400}
              priority
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;