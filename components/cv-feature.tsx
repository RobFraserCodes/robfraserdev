import { AcademicCapIcon, CloudArrowUpIcon, ServerIcon } from '@heroicons/react/20/solid'
import { CVCard } from './cv-card'

const features = [
  {
    name: 'Training & quality assurance',
    description:
      "Since 2006 I've worked in education quality assurance and client liaison, helping organisations get procedures, training and standards right. That's the core of a good onboarding system.",
    icon: AcademicCapIcon,
  },
  {
    name: 'Full-stack development',
    description:
      'React, Next.js, Node.js, Python and AWS. I design and build the whole thing myself, from the database to the screen your staff tap on.',
    icon: ServerIcon,
  },
  {
    name: 'Plain-English delivery',
    description:
      "Fixed prices, weekly previews and no jargon. I'm local to Inverness and happy to come and see how your team actually works.",
    icon: CloudArrowUpIcon,
  },
]

export default function CVFeature() {
  return (
    <div className="overflow-hidden bg-background">
      <div className="mx-auto max-w-7xl md:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-x-8 gap-y-16 sm:gap-y-20 lg:grid-cols-2 lg:items-start">
          <div className="px-6 lg:px-0 lg:pr-4 lg:pt-4">
            <div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-lg">
                <h2 className="text-base text-primary">Rob Fraser Dev</h2>
                <h3>Why work with me</h3>
                <p>
                    Most developers can build software. Fewer have spent years training people and
                    checking that procedures are followed. I&apos;ve done both, which is exactly what a
                    seasonal onboarding system needs.
                </p>
              <dl className="mt-10 max-w-xl space-y-8 text-base leading-7 text-muted-foreground lg:max-w-none">
                {features.map((feature) => (
                  <div key={feature.name} className="relative pl-9">
                    <dt className="inline font-semibold text-foreground">
                      <feature.icon className="absolute left-1 top-1 h-5 w-5 text-primary" aria-hidden="true" />
                      {feature.name}
                    </dt>{' '}
                    <dd className="inline">{feature.description}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="sm:px-6 lg:px-0">
            <CVCard className="w-full" />
          </div>
          
        </div>
      </div>
    </div>
  )
}