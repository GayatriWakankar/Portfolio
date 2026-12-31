import { DiMsqlServer } from 'react-icons/di'
import { PiMicrosoftExcelLogoFill } from 'react-icons/pi'
import { SiGit, SiJupyter, SiMysql, SiNumpy, SiPandas, SiPython, SiScikitlearn, SiSqlite } from 'react-icons/si'
import { TbBrandAzure, TbChartHistogram } from 'react-icons/tb'
import { VscAzureDevops, VscVscode } from 'react-icons/vsc'
import { skills } from '../data'
import Reveal from './Reveal'
import Section from './Section'

const tools = [
  { name: 'Python', Icon: SiPython, color: '#4b9fe0' },
  { name: 'Power BI', Icon: TbChartHistogram, color: '#f2c811' },
  { name: 'Azure', Icon: TbBrandAzure, color: '#38a3f5' },
  { name: 'T-SQL', Icon: DiMsqlServer, color: '#f0716b' },
  { name: 'MySQL', Icon: SiMysql, color: '#5fa8d3' },
  { name: 'Excel', Icon: PiMicrosoftExcelLogoFill, color: '#34b36f' },
  { name: 'Pandas', Icon: SiPandas, color: '#b59cff' },
  { name: 'NumPy', Icon: SiNumpy, color: '#5cc0e8' },
  { name: 'Scikit-learn', Icon: SiScikitlearn, color: '#f89939' },
  { name: 'SQLite', Icon: SiSqlite, color: '#7cc4ee' },
  { name: 'Azure DevOps', Icon: VscAzureDevops, color: '#4aa8ff' },
  { name: 'Git', Icon: SiGit, color: '#f4603c' },
  { name: 'Jupyter', Icon: SiJupyter, color: '#f37726' },
  { name: 'VS Code', Icon: VscVscode, color: '#3ea6f0' },
]

export default function Skills() {
  return (
    <Section id="skills" title="Skills" tone="cool">
      {/* Decorative: every tool is also listed in the text below. */}
      <div
        aria-hidden
        className="group overflow-hidden mask-[linear-gradient(to_right,transparent,black_12%,black_88%,transparent)] motion-reduce:mask-none"
      >
        <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:w-auto">
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              className={`flex shrink-0 gap-5 pr-5 sm:gap-8 sm:pr-8 motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:justify-center ${copy ? 'motion-reduce:hidden' : ''}`}
            >
              {tools.map(({ name, Icon, color }) => (
                <li key={name} className="flex size-28 flex-col items-center justify-center gap-2.5 rounded-2xl border-4 border-white/10 text-sm transition-colors hover:border-white/30">
                  <Icon size={46} color={color} />
                  {name}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <dl className="mt-14 divide-y divide-white/10">
        {skills.map((s) => (
          <Reveal key={s.group} className="grid gap-x-10 gap-y-3 py-5 md:grid-cols-[16rem_minmax(0,1fr)]">
            <dt className="font-semibold text-peach md:pt-1">{s.group}</dt>
            <dd>
              <ul className="flex flex-wrap gap-2">
                {s.items.map((i) => (
                  <li key={i} className="tag">{i}</li>
                ))}
              </ul>
            </dd>
          </Reveal>
        ))}
      </dl>
    </Section>
  )
}
