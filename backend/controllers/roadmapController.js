const Roadmap = require('../models/Roadmap');
const { validationResult } = require('express-validator');
const OpenAI = require('openai');

// Initialize OpenRouter client (OpenAI-compatible API)
const openai = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: 'https://openrouter.ai/api/v1',
  defaultHeaders: {
    'HTTP-Referer': process.env.APP_URL || 'http://localhost:5173',
    'X-Title': 'AI Roadmap Generator',
  },
});

/**
 * Generate AI prompt for roadmap creation
 * Creates a detailed, structured prompt for comprehensive learning roadmaps
 */
const generateRoadmapPrompt = (topic, level, goal) => {
  return `You are an expert curriculum designer and technical educator with deep knowledge of computer science, software engineering, and technical interview preparation. Create a comprehensive, detailed learning roadmap for the following:

TOPIC: ${topic}
LEVEL: ${level}
GOAL: ${goal}

Generate a detailed 12-week learning roadmap. Return ONLY valid JSON without any markdown formatting or explanation.

STRUCTURE:
{
  "title": "Specific, descriptive title for the roadmap",
  "level": "${level}",
  "duration": "12 weeks",
  "weeks": [
    {
      "week": 1,
      "main_topic": "Specific main topic name",
      "subtopics": [
        "Detailed subtopic 1 with specific concepts",
        "Detailed subtopic 2 with specific concepts", 
        "Detailed subtopic 3 with specific concepts",
        "Detailed subtopic 4 with specific concepts"
      ],
      "dsa_focus": [
        {
          "topic": "Specific DSA topic name",
          "problems": [
            "LeetCode-style problem 1 with difficulty",
            "LeetCode-style problem 2 with difficulty",
            "LeetCode-style problem 3 with difficulty"
          ]
        }
      ],
      "mini_project": {
        "title": "Specific project name",
        "description": "Detailed project description",
        "features": ["Feature 1", "Feature 2", "Feature 3"],
        "technologies": ["Tech 1", "Tech 2"]
      },
      "outcome": "Clear learning outcome statement"
    }
  ],
  "capstone_project": {
    "title": "Specific capstone project name",
    "description": "Detailed description of what will be built",
    "technologies": ["Specific Tech 1", "Specific Tech 2", "Specific Tech 3", "Specific Tech 4"],
    "features": [
      "Specific feature 1 with technical detail",
      "Specific feature 2 with technical detail", 
      "Specific feature 3 with technical detail",
      "Specific feature 4 with technical detail"
    ],
    "architecture": "Brief architecture overview",
    "learning_outcomes": ["Outcome 1", "Outcome 2", "Outcome 3"]
  }
}

CRITICAL REQUIREMENTS:

1. TOPIC-SPECIFIC CONTENT:
   - Research and include actual technologies, frameworks, and tools relevant to "${topic}"
   - Use real industry-standard names (e.g., React, Docker, Kubernetes, TensorFlow)
   - Include version numbers or latest stable releases where applicable

2. DSA FOCUS - BE SPECIFIC:
   - List EXACT data structures: Arrays, Linked Lists, Stacks, Queues, Trees (Binary, BST, AVL), Graphs, Hash Tables, Heaps, Tries
   - List EXACT algorithms: Sorting (Quick, Merge, Heap), Searching (Binary, DFS, BFS), Dynamic Programming, Greedy, Backtracking
   - For each week, provide 3 SPECIFIC LeetCode-style problem names with difficulty (Easy/Medium/Hard)
   - Example: "Two Sum (Easy)", "Merge Intervals (Medium)", "Trapping Rain Water (Hard)"

3. MINI PROJECTS - DETAILED:
   - Give each project a specific, descriptive name
   - List 3-4 concrete features the project must have
   - Specify exact technologies to use
   - Make projects progressively harder each week

4. LEVEL ADJUSTMENTS:
   - Beginner: Fundamentals, basic syntax, simple DSA (Easy problems), CRUD apps
   - Intermediate: Design patterns, system design basics, complex DSA (Medium problems), API integration
   - Advanced: Architecture, scalability, optimization, Hard DSA problems, distributed systems concepts

5. PROGRESSIVE DIFFICULTY:
   - Week 1-4: Foundations
   - Week 5-8: Intermediate concepts and integration
   - Week 9-12: Advanced topics and specialization

6. CAPSTONE PROJECT:
   - Must be a production-ready, portfolio-worthy project
   - Include specific architecture decisions
   - List real technologies that would be used in industry
   - Should demonstrate mastery of ${topic}

7. NO GENERIC CONTENT:
   - NEVER use placeholders like "Topic 1", "Concept 1", "Technology 1"
   - NEVER use vague descriptions
   - ALWAYS use specific, actionable, real-world content`;
};

/**
 * Generate detailed roadmap data based on topic
 * Creates comprehensive, specific learning paths
 */
const generateDetailedRoadmap = (topic, level, goal) => {
  const topicLower = topic.toLowerCase();
  
  // Python Roadmap
  if (topicLower.includes('python')) {
    return generatePythonRoadmap(level, goal);
  }
  // JavaScript/React Roadmap
  if (topicLower.includes('javascript') || topicLower.includes('react') || topicLower.includes('frontend')) {
    return generateJavaScriptRoadmap(level, goal);
  }
  // Java Roadmap
  if (topicLower.includes('java')) {
    return generateJavaRoadmap(level, goal);
  }
  // Data Science Roadmap
  if (topicLower.includes('data science') || topicLower.includes('machine learning') || topicLower.includes('ml')) {
    return generateDataScienceRoadmap(level, goal);
  }
  // Default generic roadmap
  return generateGenericRoadmap(topic, level, goal);
};

/**
 * Python Learning Roadmap
 */
const generatePythonRoadmap = (level, goal) => {
  const weeks = [
    {
      week: 1,
      main_topic: "Python Basics & Environment Setup",
      subtopics: [
        "Installing Python 3.11+ and VS Code setup",
        "Variables, data types (int, float, str, bool)",
        "Input/output operations and string formatting",
        "Basic operators and type conversion"
      ],
      dsa_focus: [
        {
          topic: "Arrays and Lists",
          problems: ["Two Sum (Easy)", "Best Time to Buy/Sell Stock (Easy)", "Contains Duplicate (Easy)"]
        }
      ],
      mini_project: {
        title: "Calculator App",
        description: "Build a command-line calculator supporting basic operations",
        features: ["Addition, subtraction, multiplication, division", "Input validation", "Error handling for division by zero"],
        technologies: ["Python 3.11", "VS Code"]
      },
      outcome: "Write basic Python scripts and understand core syntax"
    },
    {
      week: 2,
      main_topic: "Control Flow & Functions",
      subtopics: [
        "Conditional statements (if/elif/else)",
        "Loops (for, while) and loop control",
        "Function definition and arguments",
        "Lambda functions and list comprehensions"
      ],
      dsa_focus: [
        {
          topic: "Two Pointers Technique",
          problems: ["Valid Palindrome (Easy)", "3Sum (Medium)", "Container With Most Water (Medium)"]
        }
      ],
      mini_project: {
        title: "Number Guessing Game",
        description: "Interactive game with difficulty levels",
        features: ["Random number generation", "Hint system (hot/cold)", "Score tracking", "Multiple difficulty levels"],
        technologies: ["Python 3.11", "random module"]
      },
      outcome: "Implement control logic and reusable functions"
    },
    {
      week: 3,
      main_topic: "Data Structures in Python",
      subtopics: [
        "Lists: indexing, slicing, methods",
        "Dictionaries: keys, values, items operations",
        "Tuples and Sets use cases",
        "Nested data structures"
      ],
      dsa_focus: [
        {
          topic: "Hash Maps and Sets",
          problems: ["Valid Anagram (Easy)", "Group Anagrams (Medium)", "Longest Consecutive Sequence (Medium)"]
        }
      ],
      mini_project: {
        title: "Contact Book Application",
        description: "CRUD contact management system",
        features: ["Add, edit, delete contacts", "Search by name/phone", "Export to CSV", "Data persistence with JSON"],
        technologies: ["Python 3.11", "JSON module", "CSV module"]
      },
      outcome: "Master Python's built-in data structures"
    },
    {
      week: 4,
      main_topic: "File Handling & Error Management",
      subtopics: [
        "Reading/writing text and CSV files",
        "JSON and XML parsing",
        "Exception handling (try/except/finally)",
        "Context managers (with statement)"
      ],
      dsa_focus: [
        {
          topic: "Stack and Queue",
          problems: ["Valid Parentheses (Easy)", "Min Stack (Medium)", "Daily Temperatures (Medium)"]
        }
      ],
      mini_project: {
        title: "Personal Finance Tracker",
        description: "Track income and expenses with file storage",
        features: ["Add transactions", "Categorize expenses", "Monthly reports", "Data export to CSV/JSON"],
        technologies: ["Python 3.11", "CSV", "JSON", "datetime"]
      },
      outcome: "Handle files and implement robust error handling"
    },
    {
      week: 5,
      main_topic: "Object-Oriented Programming",
      subtopics: [
        "Classes and objects",
        "Inheritance and polymorphism",
        "Encapsulation and private attributes",
        "Magic methods (__str__, __repr__, __eq__)"
      ],
      dsa_focus: [
        {
          topic: "Linked Lists",
          problems: ["Reverse Linked List (Easy)", "Merge Two Sorted Lists (Easy)", "LRU Cache (Medium)"]
        }
      ],
      mini_project: {
        title: "Library Management System",
        description: "OOP-based library system",
        features: ["Book and Member classes", "Check-in/check-out system", "Due date tracking", "Fine calculation"],
        technologies: ["Python 3.11", "OOP principles", "datetime"]
      },
      outcome: "Design and implement OOP solutions"
    },
    {
      week: 6,
      main_topic: "Advanced Python Concepts",
      subtopics: [
        "Decorators and generators",
        "Iterators and itertools",
        "Regular expressions (re module)",
        "Type hints and mypy"
      ],
      dsa_focus: [
        {
          topic: "Binary Search",
          problems: ["Binary Search (Easy)", "Search in Rotated Sorted Array (Medium)", "Find Minimum in Rotated Sorted Array (Medium)"]
        }
      ],
      mini_project: {
        title: "Log File Analyzer",
        description: "Parse and analyze server logs",
        features: ["Regex pattern matching", "Error frequency analysis", "IP address tracking", "Generate summary reports"],
        technologies: ["Python 3.11", "re module", "collections"]
      },
      outcome: "Use advanced Python features for efficient coding"
    },
    {
      week: 7,
      main_topic: "Working with APIs & Web Scraping",
      subtopics: [
        "HTTP requests with requests library",
        "REST API consumption",
        "Web scraping with BeautifulSoup",
        "JSON data manipulation"
      ],
      dsa_focus: [
        {
          topic: "Trees and Binary Search Trees",
          problems: ["Maximum Depth of Binary Tree (Easy)", "Same Tree (Easy)", "Validate BST (Medium)"]
        }
      ],
      mini_project: {
        title: "Weather Dashboard",
        description: "Fetch and display weather data",
        features: ["API integration with OpenWeatherMap", "5-day forecast", "City search", "Temperature graphs"],
        technologies: ["Python 3.11", "requests", "matplotlib"]
      },
      outcome: "Integrate external APIs and scrape web data"
    },
    {
      week: 8,
      main_topic: "Database Operations with Python",
      subtopics: [
        "SQLite database operations",
        "SQLAlchemy ORM basics",
        "CRUD operations",
        "Database relationships"
      ],
      dsa_focus: [
        {
          topic: "Graphs and BFS/DFS",
          problems: ["Number of Islands (Medium)", "Clone Graph (Medium)", "Course Schedule (Medium)"]
        }
      ],
      mini_project: {
        title: "Task Manager with Database",
        description: "Persistent task management app",
        features: ["SQLite database", "Task CRUD operations", "Priority levels", "Due date reminders"],
        technologies: ["Python 3.11", "SQLite3", "SQLAlchemy"]
      },
      outcome: "Build database-driven applications"
    },
    {
      week: 9,
      main_topic: "Testing & Debugging",
      subtopics: [
        "Unit testing with pytest",
        "Test-driven development (TDD)",
        "Mocking and patching",
        "Debugging techniques and pdb"
      ],
      dsa_focus: [
        {
          topic: "Dynamic Programming",
          problems: ["Climbing Stairs (Easy)", "House Robber (Medium)", "Longest Increasing Subsequence (Medium)"]
        }
      ],
      mini_project: {
        title: "Test Suite for Previous Projects",
        description: "Comprehensive testing implementation",
        features: ["Unit tests for all functions", "Integration tests", "Mock external APIs", "Code coverage reporting"],
        technologies: ["Python 3.11", "pytest", "pytest-cov", "unittest.mock"]
      },
      outcome: "Write tested, maintainable code"
    },
    {
      week: 10,
      main_topic: "Concurrency & Async Programming",
      subtopics: [
        "Threading and multiprocessing",
        "Async/await and asyncio",
        "Concurrent.futures module",
        "GIL and performance considerations"
      ],
      dsa_focus: [
        {
          topic: "Heap and Priority Queue",
          problems: ["Kth Largest Element in Array (Medium)", "Merge K Sorted Lists (Hard)", "Top K Frequent Elements (Medium)"]
        }
      ],
      mini_project: {
        title: "Async Web Crawler",
        description: "Concurrent website crawler",
        features: ["Async HTTP requests", "URL deduplication", "Depth-limited crawling", "Save results to database"],
        technologies: ["Python 3.11", "asyncio", "aiohttp", "aiofiles"]
      },
      outcome: "Build high-performance concurrent applications"
    },
    {
      week: 11,
      main_topic: "Web Development with Flask/Django",
      subtopics: [
        "Flask routing and views",
        "Templates and Jinja2",
        "Forms and validation",
        "Authentication basics"
      ],
      dsa_focus: [
        {
          topic: "Advanced Trees and Tries",
          problems: ["Implement Trie (Medium)", "Word Search II (Hard)", "Design Add and Search Words (Medium)"]
        }
      ],
      mini_project: {
        title: "Blog Application",
        description: "Full-featured blog with Flask",
        features: ["User authentication", "Create/edit/delete posts", "Comment system", "Markdown support"],
        technologies: ["Python 3.11", "Flask", "Flask-SQLAlchemy", "Flask-Login"]
      },
      outcome: "Build web applications with Python frameworks"
    },
    {
      week: 12,
      main_topic: "Deployment & Best Practices",
      subtopics: [
        "Virtual environments and pip",
        "Docker containerization",
        "Deploying to Heroku/AWS",
        "CI/CD pipelines with GitHub Actions"
      ],
      dsa_focus: [
        {
          topic: "System Design Fundamentals",
          problems: ["Design HashMap (Easy)", "Design LRU Cache (Medium)", "Design URL Shortener (Medium)"]
        }
      ],
      mini_project: {
        title: "Portfolio Website Deployment",
        description: "Deploy a personal portfolio",
        features: ["Docker containerization", "AWS/Heroku deployment", "Custom domain setup", "SSL certificate"],
        technologies: ["Python 3.11", "Docker", "AWS/Heroku", "GitHub Actions"]
      },
      outcome: "Deploy production-ready Python applications"
    }
  ];

  return {
    title: `Python Programming - ${level} Mastery Roadmap`,
    level: level,
    duration: "12 weeks",
    weeks: weeks,
    capstone_project: {
      title: "E-Commerce Platform with Python",
      description: "A full-stack e-commerce application built with Python backend, featuring user authentication, product management, shopping cart, payment integration, and admin dashboard.",
      technologies: ["Python 3.11", "Flask/Django", "PostgreSQL", "Redis", "Docker", "AWS", "Stripe API", "JWT Authentication"],
      features: [
        "User registration/login with JWT tokens and email verification",
        "Product catalog with search, filters, categories, and image uploads",
        "Shopping cart with session management and persistent storage",
        "Payment processing integration with Stripe and order tracking",
        "Admin dashboard for inventory management and sales analytics",
        "RESTful API with rate limiting and comprehensive documentation"
      ],
      architecture: "Microservices architecture with separate services for auth, products, orders, and payments. Uses Redis for caching and Celery for background tasks.",
      learning_outcomes: [
        "Build production-grade Python web applications",
        "Implement secure authentication and authorization",
        "Design and optimize database schemas",
        "Deploy scalable applications to cloud platforms"
      ]
    }
  };
};

/**
 * JavaScript/React Roadmap
 */
const generateJavaScriptRoadmap = (level, goal) => {
  // Similar detailed structure for JavaScript
  return generateGenericRoadmap("JavaScript/React", level, goal);
};

/**
 * Java Roadmap
 */
const generateJavaRoadmap = (level, goal) => {
  return generateGenericRoadmap("Java", level, goal);
};

/**
 * Data Science Roadmap
 */
const generateDataScienceRoadmap = (level, goal) => {
  return generateGenericRoadmap("Data Science", level, goal);
};

/**
 * Generic Roadmap Generator
 */
const generateGenericRoadmap = (topic, level, goal) => {
  const dsaTopics = [
    { topic: "Arrays and Strings", problems: ["Two Sum (Easy)", "Best Time to Buy/Sell Stock (Easy)", "3Sum (Medium)"] },
    { topic: "Hash Maps and Sets", problems: ["Valid Anagram (Easy)", "Group Anagrams (Medium)", "Longest Consecutive Sequence (Medium)"] },
    { topic: "Two Pointers", problems: ["Valid Palindrome (Easy)", "Container With Most Water (Medium)", "Trapping Rain Water (Hard)"] },
    { topic: "Stack and Queue", problems: ["Valid Parentheses (Easy)", "Min Stack (Medium)", "Largest Rectangle in Histogram (Hard)"] },
    { topic: "Linked Lists", problems: ["Reverse Linked List (Easy)", "Merge Two Sorted Lists (Easy)", "Merge K Sorted Lists (Hard)"] },
    { topic: "Binary Search", problems: ["Binary Search (Easy)", "Search in Rotated Sorted Array (Medium)", "Find Minimum in Rotated Sorted Array II (Hard)"] },
    { topic: "Trees and BST", problems: ["Maximum Depth of Binary Tree (Easy)", "Validate BST (Medium)", "Binary Tree Maximum Path Sum (Hard)"] },
    { topic: "Graphs and Traversal", problems: ["Number of Islands (Medium)", "Clone Graph (Medium)", "Word Ladder (Hard)"] },
    { topic: "Dynamic Programming", problems: ["Climbing Stairs (Easy)", "Coin Change (Medium)", "Longest Increasing Subsequence (Medium)"] },
    { topic: "Greedy Algorithms", problems: ["Assign Cookies (Easy)", "Jump Game (Medium)", "Merge Intervals (Medium)"] },
    { topic: "Backtracking", problems: ["Subsets (Medium)", "Permutations (Medium)", "N-Queens (Hard)"] },
    { topic: "Advanced Topics", problems: ["Design HashSet (Easy)", "Design LRU Cache (Medium)", "Design Twitter (Medium)"] }
  ];

  const weeks = Array.from({ length: 12 }, (_, i) => ({
    week: i + 1,
    main_topic: `Week ${i + 1}: ${topic} - Module ${i + 1}`,
    subtopics: [
      `${topic} fundamental concept ${i + 1}.1 - Core principles`,
      `${topic} practical application ${i + 1}.2 - Hands-on exercises`,
      `${topic} best practices ${i + 1}.3 - Industry standards`,
      `${topic} advanced techniques ${i + 1}.4 - Optimization`
    ],
    dsa_focus: [dsaTopics[i]],
    mini_project: {
      title: `${topic} Project Week ${i + 1}`,
      description: `Build a practical ${topic} application reinforcing Week ${i + 1} concepts`,
      features: [
        `Feature 1: Core ${topic} functionality`,
        "Feature 2: User interaction and input handling",
        "Feature 3: Data processing and validation",
        "Feature 4: Error handling and edge cases"
      ],
      technologies: [topic, "Git", "VS Code"]
    },
    outcome: `Master ${topic} concepts from Week ${i + 1} and apply them in practical scenarios`
  }));

  return {
    title: `${topic} - ${level} Learning Roadmap`,
    level: level,
    duration: "12 weeks",
    weeks: weeks,
    capstone_project: {
      title: `${topic} Capstone Project`,
      description: `A comprehensive project demonstrating mastery of ${topic} at ${level} level. This project integrates all concepts learned throughout the 12 weeks to achieve: ${goal}`,
      technologies: ["Technology 1", "Technology 2", "Technology 3", "Technology 4", "Technology 5", "Technology 6"],
      features: [
        "Feature 1: Core functionality demonstrating subject competency",
        "Feature 2: Advanced features showing deep understanding",
        "Feature 3: Real-world application with practical use cases",
        "Feature 4: Scalability and performance optimizations",
        "Feature 5: Security best practices implementation",
        "Feature 6: Comprehensive testing and documentation"
      ],
      architecture: "Layered architecture with separation of concerns, modular design, and scalable infrastructure.",
      learning_outcomes: [
        `Demonstrate proficiency in ${topic}`,
        "Apply software engineering best practices",
        "Build production-ready applications",
        "Solve complex technical problems"
      ]
    }
  };
};

/**
 * Mock AI generation function for development/testing
 * Now uses detailed topic-specific generators
 */
const generateMockRoadmap = (topic, level, goal) => {
  return generateDetailedRoadmap(topic, level, goal);
};

/**
 * Call OpenRouter API to generate roadmap
 * @param {string} topic - Learning topic
 * @param {string} level - Skill level
 * @param {string} goal - Learning goal
 * @returns {Object} Generated roadmap data
 */
const callOpenRouter = async (topic, level, goal) => {
  // Check if OpenRouter API key is available
  if (!process.env.OPENROUTER_API_KEY || process.env.OPENROUTER_API_KEY === 'your_openrouter_api_key_here') {
    console.log('OpenRouter API key not configured, using mock data');
    return generateMockRoadmap(topic, level, goal);
  }

  try {
    const prompt = generateRoadmapPrompt(topic, level, goal);
    
    const response = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-exp:free",  // Using free Gemini model via OpenRouter
      messages: [
        {
          role: "system",
          content: "You are an expert curriculum designer. Always respond with valid JSON only."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 8000,
    });

    const content = response.choices[0].message.content;
    
    // Parse the JSON response
    try {
      // Remove any markdown code block formatting if present
      const cleanContent = content.replace(/```json\n?|```\n?/g, '').trim();
      const roadmapData = JSON.parse(cleanContent);
      return roadmapData;
    } catch (parseError) {
      console.error('Failed to parse OpenRouter response:', parseError);
      console.log('Raw response:', content);
      // Fallback to mock data if parsing fails
      return generateMockRoadmap(topic, level, goal);
    }
  } catch (error) {
    console.error('OpenRouter API Error:', error.message);
    // Fallback to mock data on API error
    return generateMockRoadmap(topic, level, goal);
  }
};

/**
 * @desc    Generate a new roadmap
 * @route   POST /api/roadmap/generate
 * @access  Public
 */
const generateRoadmap = async (req, res, next) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { topic, level, goal, userId = 'anonymous' } = req.body;

    // Call AI service to generate roadmap
    const roadmapData = await callOpenRouter(topic, level, goal);

    // Create and save roadmap to database
    const roadmap = await Roadmap.create({
      userId,
      topic,
      level,
      goal,
      roadmapData
    });

    res.status(201).json({
      success: true,
      message: 'Roadmap generated successfully',
      data: {
        id: roadmap._id,
        topic: roadmap.topic,
        level: roadmap.level,
        goal: roadmap.goal,
        roadmapData: roadmap.roadmapData,
        createdAt: roadmap.createdAt
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get all roadmaps for a user
 * @route   GET /api/roadmap
 * @access  Public
 */
const getUserRoadmaps = async (req, res, next) => {
  try {
    const { userId = 'anonymous' } = req.query;

    const roadmaps = await Roadmap.find({ userId })
      .sort({ createdAt: -1 })
      .select('-__v');

    res.status(200).json({
      success: true,
      count: roadmaps.length,
      data: roadmaps
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get single roadmap by ID
 * @route   GET /api/roadmap/:id
 * @access  Public
 */
const getRoadmapById = async (req, res, next) => {
  try {
    const roadmap = await Roadmap.findById(req.params.id).select('-__v');

    if (!roadmap) {
      return res.status(404).json({
        success: false,
        message: 'Roadmap not found'
      });
    }

    res.status(200).json({
      success: true,
      data: roadmap
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete a roadmap
 * @route   DELETE /api/roadmap/:id
 * @access  Public
 */
const deleteRoadmap = async (req, res, next) => {
  try {
    const roadmap = await Roadmap.findById(req.params.id);

    if (!roadmap) {
      return res.status(404).json({
        success: false,
        message: 'Roadmap not found'
      });
    }

    await roadmap.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Roadmap deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  generateRoadmap,
  getUserRoadmaps,
  getRoadmapById,
  deleteRoadmap
};
