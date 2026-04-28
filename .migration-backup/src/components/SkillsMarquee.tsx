import {
  SiPython,
  SiPandas,
  SiNumpy,
  SiScikitlearn,
  SiSpacy,
  SiTensorflow,
  SiPytorch,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNodedotjs,
  SiDotnet,
  SiMongodb,
  SiMysql,
  SiPostgresql,
  SiGooglecloud,
  SiGit,
  SiGithub,
  SiDocker,
  SiPlotly,
  SiJupyter,
  SiOpenjdk,
  SiC,
} from "react-icons/si";
import { IconType } from "react-icons";

type Skill = { name: string; Icon: IconType };

const skills: Skill[] = [
  { name: "Python", Icon: SiPython },
  { name: "Pandas", Icon: SiPandas },
  { name: "NumPy", Icon: SiNumpy },
  { name: "Scikit-learn", Icon: SiScikitlearn },
  { name: "spaCy", Icon: SiSpacy },
  { name: "TensorFlow", Icon: SiTensorflow },
  { name: "PyTorch", Icon: SiPytorch },
  { name: "SQL", Icon: SiMysql },
  { name: "PostgreSQL", Icon: SiPostgresql },
  { name: "MongoDB", Icon: SiMongodb },
  { name: "Cloud", Icon: SiGooglecloud },
  { name: "Docker", Icon: SiDocker },
  { name: "Git", Icon: SiGit },
  { name: "GitHub", Icon: SiGithub },
  { name: "Plotly", Icon: SiPlotly },
  { name: "Jupyter", Icon: SiJupyter },
  { name: "JavaScript", Icon: SiJavascript },
  { name: "TypeScript", Icon: SiTypescript },
  { name: "React", Icon: SiReact },
  { name: "Node.js", Icon: SiNodedotjs },
  { name: ".NET", Icon: SiDotnet },
  { name: "Java", Icon: SiOpenjdk },
  { name: "C", Icon: SiC },
];

export default function SkillsMarquee() {
  const row = [...skills, ...skills];
  return (
    <div className="overflow-hidden border-y hairline py-8 md:py-10 group">
      <div className="marquee-track-slow flex gap-12 md:gap-16 whitespace-nowrap items-center">
        {row.map(({ name, Icon }, i) => (
          <div
            key={`${name}-${i}`}
            className="flex items-center gap-4 text-muted-foreground hover:text-accent transition-colors"
          >
            <Icon className="text-3xl md:text-5xl shrink-0" />
            <span className="font-display text-3xl md:text-5xl tracking-tight">
              {name}
            </span>
            <span className="text-foreground/20 text-2xl md:text-4xl">✦</span>
          </div>
        ))}
      </div>
    </div>
  );
}
