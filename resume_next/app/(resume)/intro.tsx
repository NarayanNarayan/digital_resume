'use client';
import { useState } from "react";
import { useSearchParams } from 'next/navigation';
import { Profile } from '../types';

interface IntroProps {
  name?: string;
  email?: string;
  github?: string;
  linkedin?: string;
}

export default function Intro(profile: IntroProps) {

  return (
    <div className="hcontainer">
    <div className="h1">{profile.name}</div>
    <div className="links">
    <div className="link"><a href={`mailto:${profile.email}`}>Email</a></div>
    <div className="link"><a href={profile.github}>GitHub{/* :{profile.github} */}</a></div>
    <div className="link"><a href={profile.linkedin}>LinkedIn</a></div>

    </div>
    
    </div>
  );
}
