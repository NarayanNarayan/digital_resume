"use client";
import axios from "axios";
import { useEffect, useState, useCallback, Suspense } from "react";
import "./(resume)/resume.css";
import Intro from "./(resume)/intro";
import ExperienceSection from "./(resume)/experiance";
import Skills from "./(resume)/skill";
import { useSearchParams } from "next/navigation";
import Head from "next/head";
import Preview from "./preview";
import { ApiResponse, Profile } from "./types";

const url = process.env.NEXT_PUBLIC_API_URL + "/core/applicant/";
const initialData: ApiResponse<Profile> = {results:[{
  id:"1",
  name: "Narayan Gupta",
  headline:" Google | Microsoft | Meta | Ribrik",
  email: "narayan1011g@gmail.com",
  github: "https://github.com/NarayanNarayan",
  linkedin: "https://www.linkedin.com/in/narayan-gupta-539470205/",
  experiences:[{id: "1", position:"Principle Engineer", institutionName:"Google", startDate: "2020-01-01", work: "Software development"}],
  education:[{id: "1", degreeName:"PhD", major:"Physics", collegeName:"MIT", startYear: 2018, endYear: 2022}]
}], count: 1}
function HomePageContent() {
  const [res, setRes] = useState<ApiResponse<Profile>>(initialData);
  const searchParams = useSearchParams();
  const search = searchParams.get("search");

  const getCV = useCallback(() => {
    axios
      .get(url, { params: { search: search } })
      .then((response) => setRes(response.data))
      .catch((error) => console.log(error));
  }, [search]);

  useEffect(() => {
    getCV();
  }, [getCV]);
  console.log(JSON.stringify(res));
  return (
    <>
      {res.results.map(Preview)}
      {/* <Preview {...(res.results[0])}></Preview> */}
    </>
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <HomePageContent />
    </Suspense>
  );
}
{/* <Preview
        {...{
          id:"1",
          name: "Narayan Gupta",
          headline:" Google | Microsoft | Meta | Ribrik",
          email: "narayan1011g@gmail.com",
          github: "https://github.com/NarayanNarayan",
          linkedin: "https://www.linkedin.com/in/narayan-gupta-539470205/",
          experience:[{position:"Principle Engineer",institutionName:"Google"}],
          education:[{degreeName:"PhD",major:"Physics",collegeName:"MIT"}]
        }}
      ></Preview> */}