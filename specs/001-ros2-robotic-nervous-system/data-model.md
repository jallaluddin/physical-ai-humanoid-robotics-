# Data Model: Physical AI & Humanoid Robotics Educational Content

## Content Entities

### Module
- **name**: string (e.g., "Module 1: The Robotic Nervous System")
- **description**: string (overview of the module's purpose and content)
- **order**: integer (sequence number for curriculum progression)
- **learningObjectives**: array of strings (specific goals students should achieve)
- **prerequisites**: array of strings (knowledge required before starting)

### Document
- **id**: string (unique identifier for the document)
- **title**: string (display title for the page)
- **slug**: string (URL-friendly identifier)
- **module**: reference to Module entity
- **content**: MDX content string
- **order**: integer (position within the module)
- **tags**: array of strings (topics covered in the document)
- **difficulty**: enum (beginner, intermediate, advanced)
- **estimatedReadingTime**: integer (in minutes)

### Topic
- **name**: string (specific topic within a document)
- **description**: string (brief explanation of the topic)
- **relatedTopics**: array of references to other Topic entities
- **learningOutcomes**: array of strings (what students should understand after this topic)

## Relationships
- Module contains many Documents
- Document contains many Topics
- Topic relates to many other Topics

## Validation Rules
- Module name must be unique
- Document slug must be unique within a module
- Document order must be sequential within a module
- Learning objectives must align with success criteria from spec

## State Transitions
- Document draft → review → published → archived
- Module planned → in-progress → completed → retired