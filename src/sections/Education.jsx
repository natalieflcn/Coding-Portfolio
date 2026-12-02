import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import Panel from "../components/layout/Panel";
import { useSombraMode } from "../contexts/SombraModeContext";
import { useState } from "react";

const certificates = [
  {
    title: "The Complete JavaScript Course 2025: From Zero to Expert!",
    date: "Apr 2025",
    skills: ["JavaScript"],
  },
  {
    title: "JavaScript Data Structures & Algorithms",
    date: "May 2025",
    skills: ["JavaScript"],
  },
  {
    title: "The Ultimate React Course 2025: React, Next.js, Redux & More",
    date: "Aug 2025",
    skills: ["React.js", "Redux.js", "Next.js"],
  },
  {
    title: "Node.js, Express, MongoDB & More: The Complete Bootcamp",
    date: "Nov 2025",
    skills: ["Node.js", "Express.js", "MongoDB", "Mongoose ODM"],
  },
];

const courses = [
  "Programming Methods I",
  "Programming Methods II",
  "Data Structures & Algorithms",
  "Introduction to Networks",
  "Database Systems",
  "Software Engineering",
  "Topics in Computer Science",
  "Operating Systems",
  "Computer Organization",
  "Discrete Mathematics",
  "Probability & Statistics",
  "Trigonometry",
  "Calculus I",
  "Calculus II",
  "Vector Calculus",
  "Elements of Linear Algebra",
];

const Certificate = function ({ item }) {
  return (
    <div className="flex flex-col leading-snug border-t-blue-0 border-t not-last:mb-1.5 pt-1">
      <h4 className="text-xs xs:text-sm xl:text-base font-bold">
        {item.title}
      </h4>
      <p className="text-[0.5rem] xs:text-[0.6rem] xl:text-[0.7rem]">Udemy</p>
      <p className="text-[0.5rem] xs:text-[0.6rem] xl:text-[0.7rem]">{`Issued ${item.date}`}</p>
      <div className="flex  xs:gap-y-2 gap-2 mt-1 flex-wrap">
        {item.skills.map((skill, i) => (
          <span
            className="font-mono text-red-200 text-[0.5rem] xs:text-[0.6rem] xl:text-[0.7rem] border-red-100 border px-1.5 py-0.5 rounded-lg content-center"
            key={i}
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
};

function Education() {
  const [isCoursesOpen, setIsCoursesOpen] = useState(false);
  const { sombraMode } = useSombraMode();

  const handleToggleCourses = function () {
    setIsCoursesOpen((prev) => !prev);
  };
  console.log(isCoursesOpen);
  return (
    <Panel title="Education" id="education">
      <div className="flex flex-col text-start py-1   mb-3 xs:pb-0 gap-2 xs:gap-4">
        <div
          className=" sm:border-blue-0 sm:border-2 rounded-xs sm:bg-dark-300/60 p-3 pb-4"
          id="higher-education"
        >
          <h3 className="text-blue-100 font-heading text-sm xs:text-base xl:text-lg">
            Higher Education
          </h3>
          <p className="mt-1 xs:mt-0 text-xs xs:text-sm xl:text-base">
            <strong>Bachelor of Science</strong>
            <span className="font-semibold text-[0.6rem] xs:text-xs xl:text-sm">
              {" "}
              (cum laude)
            </span>{" "}
            in Computer Science
          </p>

          <p className="text-[0.6rem] leading-snug xs:text-xs xl:text-sm">
            Lehman CUNY College | Bronx, New York
          </p>

          <p
            className=" font-semibold  text-[0.6rem] leading-snug xs:text-xs xl:text-sm   hover:cursor-pointer flex items-center gap-1.5  mt-2 border-t border-red-200 pt-2"
            onClick={handleToggleCourses}
          >
            View Courses Taken
            {isCoursesOpen ? (
              <FaChevronUp
                size={15}
                fill={
                  sombraMode ? "var(--color-blue-0)" : "var(--color-red-200)"
                }
                className="hover:cursor-pointer"
              />
            ) : (
              <FaChevronDown
                size={15}
                fill={
                  sombraMode ? "var(--color-blue-0)" : "var(--color-red-200)"
                }
                className="hover:cursor-pointer"
              />
            )}
          </p>

          {isCoursesOpen && (
            <div className="flex flex-wrap gap-2 mt-1.5 gap-y-1.5 leading-relaxed">
              {courses.map((course, i) => (
                <span
                  className={`font-mono font-semibold ${i < 9 ? "text-red-200" : sombraMode ? "text-light-100" : "text-dark-100"} text-[0.5rem] xs:text-[0.6rem] xl:text-[0.7rem] ${i < 9 ? "border-red-100 " : sombraMode ? "border-light-100" : "border-dark-100 "} border py-0.5 px-1.5 rounded-lg`}
                  key={i}
                >
                  {course}
                </span>
              ))}
            </div>
          )}
        </div>
        <div className="flex flex-col px-3 gap-1">
          <h3 className="font-heading text-blue-100 text-sm xs:text-base xl:text-lg">
            Certificates
          </h3>
          {certificates.map((item, i) => (
            <Certificate item={item} key={i} />
          ))}
        </div>
      </div>
    </Panel>
  );
}

export default Education;
