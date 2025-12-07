// website/sidebars.js
module.exports = {
  tutorialSidebar: [
    {
      type: "doc",
      id: "introduction-physical-ai-humanoid-robotics/index",
      label: "Introduction to Physical AI & Humanoid Robotics"
    },
    {
      type: "doc",
      id: "robotics-fundamentals-kinematics-dynamics/index",
      label: "Robotics Fundamentals: Kinematics & Dynamics"
    },
    {
      type: "category",
      label: "Module 1: The Robotic Nervous System (ROS 2)",
      collapsed: false,
      items: [
        "ros2-ecosystem-basic-robot-control/index",
        "gazebo-simulation-urdf-modeling/index"
      ]
    },
    {
      type: "category",
      label: "Module 2: Perception & Navigation",
      collapsed: false,
      items: [
        "perception-sensors-slam-object-recognition/index",
        "navigation-path-planning-obstacle-avoidance/index",
        "manipulation-inverse-kinematics-grasping/index"
      ]
    },
    {
      type: "category",
      label: "Module 3: NVIDIA Isaac Sim & Advanced AI",
      collapsed: false,
      items: [
        "introduction-nvidia-isaac-sim/index",
        "advanced-isaac-sim-multi-robot-ai-integration/index"
      ]
    },
    {
      type: "category",
      label: "Module 4: Humanoid Robotics & VLA",
      collapsed: false,
      items: [
        "humanoid-robotics-design-control-principles/index",
        "visual-language-models-vlas-robotics/index",
        "deployment-edge-ai-jetson-orin-nano/index",
        "ethical-ai-robotics-future-trends/index"
      ]
    },
    {
      type: "doc",
      id: "capstone-project/index",
      label: "Capstone: Autonomous Humanoid with Voice Commands"
    }
  ]
};