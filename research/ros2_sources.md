# ROS 2 Module Research Sources

## Official ROS 2 Documentation:
- [Official ROS 2 Documentation Website](https://docs.ros.org/) - The primary and most up-to-date source for ROS 2 documentation, including installation, tutorials, and core concepts.
- [ROS 2 Documentation GitHub Repository](https://github.com/ros2/ros2_documentation) - Contains the source files for the official documentation, valuable for contributors and understanding structure.
- [ROS.org](https://www.ros.org/) - Serves as a product landing page for ROS 1 and ROS 2, providing high-level descriptions and links to other ROS sites.
- [ROS Package Index](https://index.ros.org/doc/ros2/)
- [Robotics Enhancement Proposals (REPs)](https://github.com/ros2/ros2_documentation/blob/humble/source/Concepts/About-Quality-Gate-With-ROS-2.md) - These proposals outline new designs and conventions for ROS 1 and ROS 2.

## ros2_control Framework:
- [Official ros2_control Documentation](https://ros-controls.github.io/ros2_control/master/doc/md/doc.html) - The primary and most comprehensive source for information on `ros2_control`, covering components, architecture, and usage.
- [ros2_control GitHub Repository](https://github.com/ros-controls/ros2_control) - Offers access to the source code, issue tracker, and contributing guidelines for `ros2_control`.
- [ros2_control_demos GitHub Repository](https://github.com/ros-controls/ros2_control_demos) - Provides examples demonstrating various functionalities and capabilities of the `ros2_control` framework.
- [ROSCon 2020: ros2_control - Universal Robot Hardware Interface for ROS2](https://roscon.ros.org/2020/presentations/ROSCon2020_ros2_control.pdf) - A presentation from ROSCon 2020 providing an overview of `ros2_control` as a universal robot hardware interface.
- [ROS Discourse: ros-controls category](https://discourse.ros.org/c/ros-controls/25) - A platform for announcements, discussions, and project governance related to the `ros-controls` project.
- [Robotics Stack Exchange: ros2_control tag](https://robotics.stackexchange.com/questions/tagged/ros2-control) - A community-driven Q&A site for specific questions and support on `ros2_control`.

## Nav2 Papers:
- [The Marathon 2: A Navigation System (IROS 2020)](https://arxiv.org/abs/2006.01201) - A foundational paper by Macenski et al. for Nav2, providing an overview of the navigation system.
- [Improving the ROS 2 Navigation Stack with Real-Time Local Costmap Updates for Agricultural Applications (ICRA 2024)](https://www.researchgate.net/publication/380720498_Improving_the_ROS_2_Navigation_Stack_with_Real-Time_Local_Costmap_Updates_for_Agricultural_Applications) - Proposes a method to enhance outdoor robot navigation using a depth camera for real-time costmap corrections.
- [Utilizability of Navigation2/ROS2 in Highly Automated and Distributed Multi-Robotic Systems for Industrial Facilities (May 2022)](https://www.researchgate.net/publication/360211145_Utilizability_of_Navigation2ROS2_in_Highly_Automated_and_Distributed_Multi-Robotic_Systems_for_Industrial_Facilities) - Explores Nav2 deployment on a custom ROS2 robotic platform for industrial applications, highlighting reliability and performance enhancements.
- [Autonomous Navigation in Agriculture Scenarios using Nav2 (Master's thesis)](https://www.researchgate.net/publication/372074558_Autonomous_Navigation_in_Agriculture_Scenarios_using_Nav2) - Investigates autonomous navigation in farm fields, comparing different Nav2 planners like DWA, MPPI, and RPP.
- [Development and Testing of an Autonomous Mobile Robot for Material Handling Using SLAM and Nav2 (January 2025)](https://www.researchgate.net/publication/380720498_Improving_the_ROS_2_Navigation_Stack_with_Real-Time_Local_Costmap_Updates_for_Agricultural_Applications) - Outlines SLAM, Nav2, and Computer Vision (CV) integration for improving material handling efficiency in autonomous mobile robots.
- [GitHub repository for ros-navigation/navigation2](https://github.com/ros-navigation/navigation2) - Provides information on citing Nav2 and related algorithms, and lists sponsors.
- [From the desks of ROS maintainers: A survey of modern & capable mobile robotics algorithms in the robot operating system 2 (2023)](https://github.com/ros-navigation/navigation2/blob/main/doc/navigation_2_survey.pdf) - A survey of modern mobile robotics algorithms in ROS 2 by Macenski et al., published in Robotics and Autonomous Systems.
- [A Comparison of Modern General-Purpose Visual SLAM Approaches (IROS 2021)](https://www.researchgate.net/publication/356578050_A_Comparison_of_Modern_General-Purpose_Visual_SLAM_Approaches) - A relevant source by Merzlyakov and Macenski for comparisons of Visual SLAM approaches.

## URDF/Xacro Best Practices:
- [Practical ROS 2: Building Real Robot Applications](https://www.packtpub.com/product/practical-ros-2-9781838649231) - A book that covers URDF/Xacro best practices.
- [URDF, Xacro, and Gazebo Models - Articulated Robotics](https://articulatedrobotics.xyz/master-the-basics/urdf-xacro-and-gazebo-models/) - Discusses leveraging Xacro for modularity and reusability over plain URDF, and structuring robot models.
- [Creating a URDF for a ROS 2 Robot](https://docs.ros.org/en/humble/Tutorials/URDF/Building-a-Visual-Robot-Model-with-URDF-from-Scratch.html) - Official ROS 2 tutorial on creating URDF, including defining links, joints, and visual/collision properties.
- [Xacro documentation](https://wiki.ros.org/xacro) - Official documentation for Xacro, explaining its features for variables, mathematical expressions, and macros.
- [ROS 2 Tutorials: URDF](https://docs.ros.org/en/humble/Tutorials/URDF/URDF-C++-API.html) - Provides tutorials on URDF in ROS 2, including C++ API usage and parsing.
- [SolidWorks to URDF Exporter - YouTube](https://www.youtube.com/watch?v=F3aJ180iJ7Y) - A tutorial on generating STLs from CAD models using SolidWorks to URDF Exporter.
- [URDF for Beginners - YouTube](https://www.youtube.com/watch?v=T_X-jVzN42c) - A beginner-friendly video guide on URDF concepts.
- [ROS Tutorials - URDF basics](https://www.youtube.com/watch?v=uK4eT58I_z4) - Another basic URDF tutorial.
- [ROS 2 Documentation: Xacro](https://docs.ros.org/en/humble/How-To-Guides/Using-Xacro-to-Clean-Up-Your-URDF.html) - How-to guide on using Xacro to clean up URDF files in ROS 2.
- [The Construct: ROSject - URDF Tutorials](https://www.theconstruct.ai/ros-academy-courses/ros-basics-in-5-days-python/ros-urdf-tutorial/) - Provides URDF tutorials with practical examples.
- [ROS Wiki: URDF](https://wiki.ros.org/urdf) - Comprehensive resource on URDF, covering its specification and usage.
- [ROS 2 Tutorials: `robot_state_publisher`](https://docs.ros.org/en/humble/Tutorials/URDF/Using-the-robot_state_publisher.html) - Explains how to use `robot_state_publisher` with URDF/Xacro in ROS 2.
- [Best Practices for ROS URDF/XACRO - Read the Docs](https://rt-thread-robot.readthedocs.io/en/latest/robot/urdf_xacro_best_practices.html) - Outlines best practices for URDF/Xacro, including modular design and naming conventions.
- [URDF (Unified Robot Description Format) Tutorial](https://www.machinelearningsite.com/urdf-unified-robot-description-format/) - A tutorial covering the basics of URDF and its XML structure.
- [ROS Stack Exchange: URDF vs Xacro](https://robotics.stackexchange.com/questions/10041/urdf-vs-xacro-whats-the-difference) - Discussion on the differences and best use cases for URDF and Xacro.
