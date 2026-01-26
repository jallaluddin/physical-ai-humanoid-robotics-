import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import ModuleCard from '@site/src/components/ModuleCard';
import Heading from '@theme/Heading';
import styles from './index.module.css';

// Module data for the textbook
const modules = [
  {
    id: 'module-1',
    title: 'Module 1: The Robotic Nervous System (ROS 2)',
    description: 'Learn the fundamentals of Robot Operating System 2, including nodes, topics, services, and actions.',
    icon: '🤖',
    colorScheme: 'primary',
    moduleNumber: 1,
    href: '/docs/module-1/introduction',
    estimatedDuration: '2-3 hours',
    chapterCount: 4
  },
  {
    id: 'module-2',
    title: 'Module 2: The Digital Twin (Gazebo & Unity)',
    description: 'Master physics simulation with Gazebo, Unity, and digital twins for robot testing and development.',
    icon: '🌍',
    colorScheme: 'secondary',
    moduleNumber: 2,
    href: '/docs/module2/',
    estimatedDuration: '3-4 hours',
    chapterCount: 5
  },
  {
    id: 'module-3',
    title: 'Module 3: The AI Robot Brain (NVIDIA Isaac™)',
    description: 'Explore advanced control systems for humanoid robots, including kinematics and dynamics.',
    icon: '🦾',
    colorScheme: 'accent',
    moduleNumber: 3,
    href: '/docs/module3/',
    estimatedDuration: '4-5 hours',
    chapterCount: 6
  },
  {
    id: 'module-4',
    title: 'Module 4: Vision-Language-Action (VLA) ',
    description: 'Integrate AI and machine learning into robotic systems for cognitive behaviors and decision making.',
    icon: '🧠',
    colorScheme: 'purple',
    moduleNumber: 4,
    href: '/docs/module4/',
    estimatedDuration: '3-4 hours',
    chapterCount: 4
  }
];

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <div className={styles.buttons}>
          <Link
            className="button button--secondary button--lg"
            to="/docs/module-1/introduction">
            Start Learning - Module 1
          </Link>
        </div>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={`Welcome to ${siteConfig.title}`}
      description="Physical AI & Humanoid Robotics Textbook - Learn robotics, AI, and embodied intelligence">
      <HomepageHeader />
      <main>
        <section className={styles.modulesSection}>
          <div className="container padding-vert--lg">
            <div className="row">
              <div className="col col--12">
                <Heading as="h2" className={clsx('margin-bottom--lg', styles.sectionTitle)}>
                  Course Modules
                </Heading>
                <p className={clsx('margin-bottom--xl', styles.sectionDescription)}>
                  Explore our comprehensive curriculum designed for students and developers learning robotics, AI, and embodied intelligence.
                </p>
              </div>
            </div>
            <div className="row">
              {modules.map((module) => (
                <div key={module.id} className="col col--12 col--md-6 margin-bottom--lg">
                  <ModuleCard {...module} />
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
