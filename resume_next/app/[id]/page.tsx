"use client";
import axios from "axios";
import { useEffect, useState, useCallback } from "react";

import "./resume.css";

import Intro from "../(resume)/intro";
import ExperienceSection from "../(resume)/experiance";
import Projects from "../(resume)/project";
import Achievements from "../(resume)/achievement";
import Skills from "../(resume)/skill";
import Education from "../(resume)/education";

const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";
const url = {
  applicant: `${baseUrl}/core/applicant/`,
  education: `${baseUrl}/core/education/`,
  experience: `${baseUrl}/core/experience/`,
  project: `${baseUrl}/core/project/`,
  certification: `${baseUrl}/core/certification/`,
  achievement: `${baseUrl}/core/achievement/`,
};

const theData = {
  name: "",
  email: "narayan1011g@gmail.com",
  github: "https://github.com/NarayanNarayan",
  linkedin: "https://www.linkedin.com/in/narayan-gupta-539470205/",
  education: [
    {
      id: "1",
      collegeName: "",
      fromDate: "",
      toDate: "",
      degreeName: "",
      major: "",
      startYear: 2020,
      endYear: 2024,
    },
  ],
  experience: [
    {
      id: "1",
      position: "",
      fromDate: "",
      toDate: "",
      description: "",
      line: [""],
      institutionName: "",
      startDate: "",
      work: "",
    },
  ],
  project: [
    {
      id: "1",
      topic: "",
      fromDate: "",
      toDate: "",
      description: "",
      line: [""],
      name: "",
      startDate: "",
      work: "",
    },
  ],
  achievement: [{
    id: "1",
    name: ""
  }]
};
/* theData.education[0]={
  collegeName: "IIT Kharagpur",
  fromDate: "Aug22",
  toDate: "Aug22",
  degreeName: "Bachelors",
  major: "Computer Science And Engineering",
  cgpa: 8.03,
} */
theData.experience[0]={
  id: "1",
  position: "Software Engineering 2 @ Citrix",
  fromDate: "Aug22",
  toDate: "Aug22",
  description: "Developing Citrix Virtual Workspace",
  line: ["Some Innovation", "Some Implimentation", "Some work", "Some work"],
  institutionName: "Citrix",
  startDate: "2022-08-01",
  work: "Developing Citrix Virtual Workspace",
}
theData.project[0]={
  id: "1",
  topic: "eBPF Benchmark",
  fromDate: "Aug22",
  toDate: "Aug22",
  description: "eBPF is like Javascrit for Kernel",
  line: ["Some Innovation", "Some Implimentation", "Some work", "Some work"],
  name: "eBPF Benchmark",
  startDate: "2022-08-01",
  work: "eBPF is like Javascrit for Kernel",
}





export default function SomeResume({ params }: any) {
  const [res, setRes] = useState({});
  const saveEducation = useCallback((data: any) => {
    theData.education.push({
      collegeName: data.collegeName,
      fromDate: data.fromDate,
      toDate: data.toDate,
      degreeName: data.degreeName,
      major: data.major,
      ...(data.cgpa && { cgpa: data.cgpa }),
    })
  }, []);

  const getEducation = useCallback(() => {
    for (var i of [1,2]){
      axios
      .get(url.education + `${i}`)
      .then((response) => saveEducation(response.data))
      .catch((error) => console.log(error));
    }
  }, [saveEducation]);

  const getCV = useCallback(() => {
    axios
      .get(url.applicant + `${params.id}`)
      .then((response) => setRes(response.data))
      .then(()=>getEducation())
      .catch((error) => console.log(error));
  }, [params.id, getEducation]);

  useEffect(() => {
    getCV();
  }, [getCV]);
  console.log(JSON.stringify(res));
  console.log(theData);
  return (
    <main id="printable">
      <Intro {...res}></Intro>
      <Education
        {...theData}
      ></Education>
      <ExperienceSection
        {...theData}
      ></ExperienceSection>
      <Projects
        {...theData}
      ></Projects>
      <Achievements
        {...{
          achievements: ["Got AIR 1 in JEE Advanced 2018"],
        }}
      ></Achievements>
    </main>
  );
}
