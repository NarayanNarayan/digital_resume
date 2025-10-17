'use client';
import { useState } from "react";
import { useSearchParams } from 'next/navigation';
import { Experience } from '../types';

function point(s: string) {
  return (
    <li key={s}>{s}</li>
  )
}

function ExperienceItem(exp: Experience) {
  return (
    <>
    <div className="hcontainer"> 
    <div className="h3">{exp.position}</div>
    <div >{exp.fromDate}-{exp.toDate}</div>
    </div>
    <p className="h4">{exp.description}</p>
    
    {exp.line?.map(point)}
    </>
  );
}

interface ExperienceSectionProps {
  experience: Experience[];
}

export default function ExperienceSection(data: ExperienceSectionProps) {

  return (
    <>
    <div className="h2">Experience</div>
    {/* <Experience {...exps}></Experience> */}
    {data.experience.map((exp, index) => <ExperienceItem key={index} {...exp} />)}
    </>
  );
}
