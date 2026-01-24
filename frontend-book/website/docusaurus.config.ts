import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'Physical AI & Humanoid Robotics',
  tagline: 'Module 1: The Robotic Nervous System (ROS 2)',
  favicon: 'img/favicon.ico',
  future: { v4: true },

  // GitHub Pages config
  url: 'https://jallaluddin.github.io',
  baseUrl: '/physical-ai-humanoid-robotics-/',
  organizationName: 'jallaluddin',
  projectName: 'physical-ai-humanoid-robotics-',
  deploymentBranch: 'gh-pages',
  onBrokenLinks: 'throw',

  i18n: { defaultLocale: 'en', locales: ['en'] },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl:
            'https://github.com/jallaluddin/frontend-book/tree/main/website/',
        },
        blog: {
          showReadingTime: true,
          editUrl:
            'https://github.com/jallaluddin/frontend-book/tree/main/website/',
        },
        theme: { customCss: './src/css/custom.css' },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/docusaurus-social-card.jpg',
    colorMode: { respectPrefersColorScheme: true },
    navbar: {
      title: 'Physical AI & Robotics',
      logo: { alt: 'Logo', src: 'img/logo.svg' },
      items: [
        { type: 'docSidebar', sidebarId: 'tutorialSidebar', position: 'left', label: 'Modules' },
        { to: '/blog', label: 'Blog', position: 'left' },
        { href: 'https://github.com/jallaluddin/frontend-book', label: 'GitHub', position: 'right' },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Modules',
          items: [
            { label: 'Introduction to ROS 2', to: '/docs/module-1/ros2-fundamentals' },
            { label: 'AI-to-Robot Control', to: '/docs/module-1/rclpy-ai-control' },
            { label: 'Humanoid Modeling', to: '/docs/module-1/humanoid-urdf' },
          ],
        },
        {
          title: 'Resources',
          items: [
            { label: 'ROS 2 Docs', href: 'https://docs.ros.org/en/humble/' },
            { label: 'Docusaurus', href: 'https://docusaurus.io' },
          ],
        },
        {
          title: 'More',
          items: [
            { label: 'Blog', to: '/blog' },
            { label: 'GitHub', href: 'https://github.com/jallaluddin/frontend-book' },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Physical AI & Humanoid Robotics Education. Built with Docusaurus.`,
    },
    prism: { theme: prismThemes.github, darkTheme: prismThemes.dracula },
  } satisfies Preset.ThemeConfig,
};

export default config;
