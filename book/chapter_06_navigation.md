# Chapter 6: Navigation: Path Planning & Obstacle Avoidance

Robot navigation is the capability of a robot to determine its own position in its environment and to intelligently plan a path to a target location while avoiding collisions. This chapter delves into the fundamental aspects of path planning and obstacle avoidance.

## Path Planning

**Path planning** is the process of finding a sequence of movements for a robot to travel from a starting point to a goal, usually optimizing for certain criteria like shortest distance, least time, or minimum energy consumption. Path planning can be categorized into global and local planning.

### Global Path Planning

**Global path planning** computes an entire path from start to goal before the robot begins to move. It requires a complete map of the environment. Algorithms commonly used include:

*   **Dijkstra's Algorithm:** Finds the shortest path between nodes in a graph, suitable for grid-based maps.
*   **A* (A-star) Algorithm:** An extension of Dijkstra's that uses a heuristic to guide its search, making it more efficient for larger maps.
*   **PRM (Probabilistic Roadmaps):** Builds a roadmap of collision-free paths by sampling random configurations in the free space.
*   **RRT (Rapidly-exploring Random Trees):** Explores the configuration space by growing a tree from the start configuration until it reaches the goal or a connection can be made.

Global planners are effective for static environments where the map is known in advance.

### Local Path Planning

**Local path planning** (or reactive navigation) focuses on immediate obstacle avoidance and adjusting the global path based on real-time sensor data. It operates in dynamic environments where unforeseen obstacles might appear. Key algorithms include:

*   **Dynamic Window Approach (DWA):** Considers the robot's dynamic constraints (e.g., maximum velocity, acceleration) to sample possible velocities and selects the one that leads closest to the goal without collision.
*   **Vector Field Histogram (VFH/VFH+):** Represents obstacles in a histogram grid and chooses a direction with the lowest obstacle density.
*   **Model Predictive Path Integral (MPPI):** A sampling-based optimal control method that considers future trajectories and their costs to select the best control action.

Local planners ensure the robot can safely navigate in cluttered and changing environments.

## Obstacle Avoidance

**Obstacle avoidance** is the crucial task of preventing collisions between the robot and objects in its environment. This capability relies heavily on real-time sensor data (LiDAR, depth cameras, ultrasonic sensors) and robust algorithms.

Key strategies for obstacle avoidance:

*   **Costmaps:** A grid-based representation of the environment where each cell stores a cost value indicating the proximity or danger of an obstacle. Path planners then seek to find paths through areas with low costs.
*   **Collision Detection:** Algorithms that continuously check for intersections between the robot's body and environmental obstacles.
*   **Reactive Avoidance:** Simple rules-based or behavior-based systems that trigger evasive actions when obstacles are detected within a safety zone.
*   **Predictive Avoidance:** More advanced methods that forecast the movement of dynamic obstacles and plan paths to avoid future collisions.

Effective navigation systems integrate both global and local planning, allowing robots to leverage detailed maps for long-range goals while reacting dynamically to immediate threats. The ROS 2 Navigation Stack (Nav2) provides a comprehensive framework for implementing these capabilities.