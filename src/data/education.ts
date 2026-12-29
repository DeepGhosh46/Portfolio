export interface EducationItem {
  institution: string;
  degree: string;
  specialization: string;
  duration: string | null; // Editable - add confirmed dates here
  coursework: string[]; // Editable - add confirmed coursework
  internships: string[];
  certifications: string[];
  hackathons: string[];
  achievements: string[];
}

// Only confirmed information is included below. Unconfirmed fields are left empty.
export const education: EducationItem[] = [
  {
    institution: "The Neotia University",
    degree: "Computer Science and Engineering",
    specialization: "Artificial Intelligence & Machine Learning",
    duration: null,
    coursework: [],
    internships: [],
    certifications: [],
    hackathons: [],
    achievements: [],
  },
];
