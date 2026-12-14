import Panel from "../components/layout/Panel";
import pokedex from "../assets/videos/natys-pokedex.mp4";
import diapr from "../assets/videos/diapr.mp4";
import handbook from "../assets/videos/handbook.mp4";
import Label from "../components/decorative/Label";

const projects = [
  {
    video: handbook,
    title: "SWE Handbook",
    techStack: ["Claude Code", "React", "TypeScript", "Express", "PostgreSQL"],
    description:
      "SWE Handbook is a full-stack interview-prep app designed to help software engineers study smarter and walk into technical interviews with confidence. Users can work through more than 1,800 interview flashcards with a Leitner spaced-repetition study mode, take timed self-assessments, and monitor their performance to highlight their weak areas.",
    link: "https://swe-handbook.vercel.app/",
  },
  {
    video: diapr,
    title: "Debí ir a Puerto Rico",
    techStack: ["React", "Node.js", "Express", "MongoDB", "JWT", "Cloudinary"],
    description:
      "Drawing inspiration from Bad Bunny's latest album (dtmf), Debí ir a Puerto Rico is a tourism app designed to connect people to the best parts of Puerto Rico. With 35 explorations and 190 locations, explorers are given a fresh way to experience the island, while Ambassadors can continue curating personalized explorations to highlight their favorite spots on the island.",
    link: "https://diapr.org/",
  },
  {
    video: pokedex,
    title: "Naty's Pokédex",
    techStack: ["HTML", "CSS", "JavaScript", "Google Maps API", "LocalStorage"],
    description:
      "Naty's Pokédex is a responsive vanilla JavaScript SPA that mimics the functionality of a classic Pokédex. It performs a live search against 1000+ Pokémon from PokéAPI and lets users track where they've caught each Pokémon on an interactive map - allowing users to explore, catch, and manage their favorite Pokémon in an engaging way.",
    link: "https://natys-pokedex.netlify.app/",
  },
];
const Project = function ({ project }) {
  return (
    <div className="flex w-full text-start p-2 pt-3">
      <div className="flex flex-col gap-2 xl:flex-row xl:gap-5">
        <a
          href={project.link}
          className="xl:w-[40%]  w-full xl:self-center shrink-0"
        >
          <video
            autoPlay
            loop
            muted
            src={project.video}
            className="border-2 border-blue-0  w-full"
          />
        </a>

        <div className="flex flex-col gap-2  lg:text-start lg:gap-1">
          <a href={project.link} target="_blank" rel="noopener noreferrer">
            <h3 className="font-heading text-sm xs:text-base sm:text-lg lg:text-xl xl:text-2xl hover:text-blue-0 hover:text-shadow-blue-100 hover:text-shadow-[0_0_4px_--color-light-100] active:text-blue-0 active:text-shadow-blue-100 active:text-shadow-[0_0_4px_--color-light-100] in-data-[mode=corporate]:text-red-200 ">
              {project.title}
            </h3>
          </a>
          <div className="flex flex-wrap lg:justify-start gap-1 sm:gap-2 lg:text-start">
            {project.techStack.map((language, i) => (
              <Label key={i} className=" ">
                {language}
              </Label>
            ))}
          </div>
          <p className="text-[0.7rem] leading-snug md:text-xs xl:text-sm">
            {project.description}
          </p>
        </div>
      </div>
    </div>
  );
};
function Projects() {
  return (
    <Panel title="Projects" id="projects">
      <div className="flex flex-col gap-2 xs:gap-5">
        {projects.map((project, i) => (
          <Project project={project} key={i} />
        ))}
      </div>
    </Panel>
  );
}

export default Projects;
