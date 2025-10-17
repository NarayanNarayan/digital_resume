export interface Profile {
  id: string;
  name: string;
  email: string;
  headline: string;
  github: string;
  linkedin: string;
  website?: string;
  about?: string;
  interests?: string;
  summary?: string;
  vision?: string;
  ideas?: string;
  contact?: string;
  dob?: string;
  address?: string;
  pin?: string;
  city?: string;
  state?: string;
  country?: string;
  pic?: string;
  skills?: Skill[];
  experiences?: Experience[];
  projects?: Project[];
  education?: Education[];
  certifications?: Certification[];
  achievements?: Achievement[];
}

export interface Skill {
  id: string;
  name: string;
}

export interface Experience {
  id: string;
  position: string;
  institutionName: string;
  startDate: string;
  endDate?: string;
  work: string;
  fromDate?: string;
  toDate?: string;
  description?: string;
  line?: string[];
}

export interface Project {
  id: string;
  name: string;
  startDate: string;
  endDate?: string;
  work: string;
  topic?: string;
  fromDate?: string;
  toDate?: string;
  description?: string;
  line?: string[];
}

export interface Education {
  id: string;
  degreeName: string;
  major?: string;
  collegeName: string;
  startYear: number;
  endYear?: number;
  fromDate?: string;
  toDate?: string;
  cgpa?: number;
}

export interface EducationData {
  collegeName: string;
  fromDate: string;
  toDate: string;
  degreeName: string;
  major: string;
  cgpa?: number;
}

export interface Certification {
  id: string;
  name: string;
  certificationId?: string;
  issuingAthority: string;
  issueDate: string;
}

export interface Achievement {
  id: string;
  name: string;
}

export interface ApiResponse<T> {
  results: T[];
  count: number;
  next?: string;
  previous?: string;
}