import { OrbitingCircles } from "./OrbitingCircles"

export function Frameworks() {
  const skills = [
    'auth0',
    'bootstrap',
    'html5',
    'css3',
    'python',
    'django',
    'openai',
    'react',
    'vite.js',
    'tailwindcss',
    'github',
    'visualstudiocode',
    'javascript',
    'git',
    'sqlite',

  ]
  return (
    <div className="relative   flex h-[15rem] w-full flex-col items-end justify-end">
      <OrbitingCircles iconSize={40}>
        {skills.map((skill) => (
          <Icon key={skill} src={`public/assets/logos/${skill}.svg`} />
        ))}
      </OrbitingCircles>
      <OrbitingCircles iconSize={30} radius={100} reverse speed={2}>
                {skills.map((skill) => (
          <Icon key={skill} src={`public/assets/logos/${skill}.svg`} />
        ))}
      </OrbitingCircles>
    </div>
  )
}


const Icon = ({ src }) =>{
  return (
    <img src={src} className="duration-200 rounded-sm hover:scale-110"/>)
}