import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.
 */
const sidebars: SidebarsConfig = {
  // By default, Docusaurus generates a sidebar from the docs folder structure
  tutorialSidebar: [
    'intro',
    {
      type: 'category',
      label: 'Module 1: The Robotic Nervous System (ROS 2)',
      items: [
        'module-1/introduction',
        'module-1/ros2-fundamentals',
        'module-1/rclpy-ai-control',
        'module-1/humanoid-urdf',
      ],
    },
    {
      type: 'category',
      label: 'Module 2: Digital Twin Simulation (Gazebo & Unity)',
      items: [
        'module2/index',
        'module2/summary',
        'module2/conclusion',
        'module2/cross-links',
        'module2/references',
        'module2/digital-twin-concept',
        {
          type: 'category',
          label: 'Chapter 1: Physics Simulation in Gazebo',
          items: [
            'module2/chapter1-gazebo-physics/index',
            'module2/chapter1-gazebo-physics/gravity-modeling',
            'module2/chapter1-gazebo-physics/dynamics-simulation',
            'module2/chapter1-gazebo-physics/collision-handling',
            'module2/chapter1-gazebo-physics/world-configuration',
            'module2/chapter1-gazebo-physics/model-placement',
            'module2/chapter1-gazebo-physics/humanoid-scenarios',
            'module2/chapter1-gazebo-physics/troubleshooting',
          ],
        },
        {
          type: 'category',
          label: 'Chapter 2: High-Fidelity Digital Twins in Unity',
          items: [
            'module2/chapter2-unity-digital-twins/index',
            'module2/chapter2-unity-digital-twins/rendering-techniques',
            'module2/chapter2-unity-digital-twins/environment-creation',
            'module2/chapter2-unity-digital-twins/human-robot-interaction',
          ],
        },
        {
          type: 'category',
          label: 'Chapter 3: Sensor Simulation',
          items: [
            'module2/chapter3-sensor-simulation/index',
            'module2/chapter3-sensor-simulation/lidar-simulation',
            'module2/chapter3-sensor-simulation/depth-camera-simulation',
            'module2/chapter3-sensor-simulation/imu-simulation',
            'module2/chapter3-sensor-simulation/training-applications',
            'module2/chapter3-sensor-simulation/sim2real-transfer',
            'module2/chapter3-sensor-simulation/simulation-gap',
            'module2/chapter3-sensor-simulation/validation-best-practices',
          ],
        },
      ],
    },
    {
      type: 'category',
      label: 'Module 3: AI-Robot Brain using NVIDIA Isaac™',
      items: [
        'module3/index',
        {
          type: 'category',
          label: 'Chapter 1: Isaac Sim',
          items: [
            'module3/isaac-sim/index',
            'module3/isaac-sim/photorealistic-simulation',
            'module3/isaac-sim/synthetic-data-generation',
            'module3/isaac-sim/simulation-workflows',
          ],
        },
        {
          type: 'category',
          label: 'Chapter 2: Isaac ROS',
          items: [
            'module3/isaac-ros/index',
            'module3/isaac-ros/visual-slam',
            'module3/isaac-ros/hardware-acceleration',
            'module3/isaac-ros/navigation-systems',
          ],
        },
        {
          type: 'category',
          label: 'Chapter 3: Nav2',
          items: [
            'module3/nav2/index',
            'module3/nav2/path-planning',
            'module3/nav2/bipedal-navigation',
            'module3/nav2/humanoid-locomotion',
          ],
        },
      ],
    },
    {
      type: 'category',
      label: 'Module 4: Vision-Language-Action (VLA) Systems',
      items: [
        'module4/index',
        {
          type: 'category',
          label: 'Chapter 1: VLA Architecture Fundamentals',
          items: [
            'module4/chapter1-vla-architecture/index',
            'module4/chapter1-vla-architecture/vision-components',
            'module4/chapter1-vla-architecture/language-components',
            'module4/chapter1-vla-architecture/action-components',
            'module4/chapter1-vla-architecture/integration-patterns',
          ],
        },
        {
          type: 'category',
          label: 'Chapter 2: Voice-to-Action Pipelines',
          items: [
            'module4/chapter2-voice-to-action/index',
            'module4/chapter2-voice-to-action/speech-recognition',
            'module4/chapter2-voice-to-action/command-mapping',
            'module4/chapter2-voice-to-action/pipeline-architectures',
          ],
        },
        {
          type: 'category',
          label: 'Chapter 3: Cognitive Planning with LLMs',
          items: [
            'module4/chapter3-cognitive-planning/index',
            'module4/chapter3-cognitive-planning/llm-robotics-integration',
            'module4/chapter3-cognitive-planning/task-decomposition',
            'module4/chapter3-cognitive-planning/planning-algorithms',
          ],
        },
        {
          type: 'category',
          label: 'Chapter 4: Capstone - Autonomous Humanoid System',
          items: [
            'module4/chapter4-capstone-humanoid/index',
            'module4/chapter4-capstone-humanoid/system-integration',
            'module4/chapter4-capstone-humanoid/simulation-scenarios',
            'module4/chapter4-capstone-humanoid/evaluation-metrics',
          ],
        },
        'module4/glossary',
        'module4/references',
      ],
    },
  ],

  // But you can create a sidebar manually
  /*
  tutorialSidebar: [
    'intro',
    'hello',
    {
      type: 'category',
      label: 'Tutorial',
      items: ['tutorial-basics/create-a-document'],
    },
  ],
   */
};

export default sidebars;
