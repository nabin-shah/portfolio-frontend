/**
 * Centralized API Service Layer
 *
 * All backend communication goes through this module.
 * Base URL points to the Spring Boot REST API running on port 8080.
 * CORS is configured on the backend to allow requests from http://localhost:5173.
 *
 * If the backend is offline or returns an empty list during development,
 * fallback seed data is provided so the UI is never empty.
 */

const API_BASE_URL = 'http://localhost:8080/api';

/**
 * Fallback seed data — real engineering projects used when the
 * backend is unreachable or returns an empty project list.
 */
const SEED_PROJECTS = [
  {
    id: 1,
    title: 'Self-Hosted Full-Stack Portfolio & Linux Server',
    bulletPoints: [
      'Engineered a decoupled full-stack web application utilizing Java Spring Boot 3 REST APIs and a responsive React 19 interface.',
      'Provisioned and deployed a bare-metal Linux server (Lenovo ThinkCentre M720q) running a persistent PostgreSQL database.',
      'Configured Cloudflare Tunnels to securely route public domain traffic to the local application without opening router firewall ports or exposing local IPs.'
    ],
    techStack: 'Java 17, Spring Boot 3, React 19, PostgreSQL, Cloudflare Tunnels, Bare-Metal Linux, Vite',
    githubUrl: 'https://github.com/mrshah/portfolio',
    liveDemoUrl: '/',
  },
  {
    id: 2,
    title: 'Multiplayer Typing Race Game with Score Tracking',
    bulletPoints: [
      'Built a multithreaded command-line typing game in Java utilizing Socket programming for real-time concurrent client sessions [source: 1].',
      'Implemented strict thread synchronization mechanisms across shared server resources to ensure data consistency and smooth gameplay [source: 1].',
      'Architected persistent player score tracking and user authentication backed by a relational database via JDBC [source: 1].'
    ],
    techStack: 'Java, Multithreading, Socket Programming, JDBC, OOP',
    githubUrl: 'https://github.com',
    liveDemoUrl: null,
  },
  {
    id: 3,
    title: 'Predator vs. Predator AI Tournament Simulation',
    bulletPoints: [
      'Built and trained autonomous predator AI teams using Asynchronous Advantage Actor-Critic (A2C) reinforcement learning [source: 1].',
      'Modeled complex survival mechanics and competitive behaviors inside a dynamic 100x100 simulation arena [source: 1].',
      'Accelerated parallel training sessions and performance analysis utilizing PyTorch and NVIDIA CUDA GPU processing [source: 1].'
    ],
    techStack: 'Python, PyTorch, CUDA, Machine Learning, Reinforcement Learning',
    githubUrl: 'https://github.com',
    liveDemoUrl: null,
  },
  {
    id: 4,
    title: 'ESP32 Real-Time Environmental IoT Monitor',
    bulletPoints: [
      'Developed an ESP32 microcontroller system for live environmental monitoring, optimizing C/C++ firmware for wireless sensor telemetry [source: 1].',
      'Built a responsive web interface (HTML/CSS/JS) for real-time data visualization and remote device control [source: 1].',
      'Integrated RESTful APIs and MQTT protocols for reliable, low-latency sensor-to-cloud data transmission [source: 1].'
    ],
    techStack: 'C/C++, RESTful APIs, HTML/CSS/JS, MQTT, Embedded Systems',
    githubUrl: 'https://github.com',
    liveDemoUrl: null,
  },
  {
    id: 5,
    title: 'Personalized Room Design Web App',
    bulletPoints: [
      'Developed an interactive React.js web application providing automated layout customization and design recommendations [source: 1].',
      'Implemented secure user authentication and persistent configuration storage backed by a local MySQL database [source: 1].'
    ],
    techStack: 'React.js, MySQL, Local Storage, Web Development',
    githubUrl: 'https://github.com',
    liveDemoUrl: 'https://example.com',
  },
];

/**
 * Fetches all projects from the backend.
 * Falls back to seed data if the backend is offline or returns an empty array.
 * @returns {Promise<Array>} Array of project objects.
 */
export async function getProjects() {
  try {
    const response = await fetch(`${API_BASE_URL}/projects`);

    if (!response.ok) {
      console.warn(`Backend returned ${response.status}, using fallback seed data.`);
      return SEED_PROJECTS;
    }

    const data = await response.json();

    // If backend returns an empty list, provide seed data for dev
    if (!data || data.length === 0) {
      console.info('Backend returned empty project list, using fallback seed data.');
      return SEED_PROJECTS;
    }

    return data;
  } catch (err) {
    // Network error — backend is unreachable
    console.warn('Backend unreachable, using fallback seed data:', err.message);
    return SEED_PROJECTS;
  }
}

/**
 * Sends a contact form message to the backend.
 * @param {{ senderName: string, senderEmail: string, messageBody: string }} messageData
 * @returns {Promise<string>} A success confirmation string from the API.
 */
export async function sendContactMessage(messageData) {
  const response = await fetch(`${API_BASE_URL}/contact`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(messageData),
  });

  if (!response.ok) {
    // Spring Boot may return JSON error bodies with varying shapes
    const errorBody = await response.json().catch(() => null);
    throw new Error(
      errorBody?.message || errorBody?.error || `Failed to send message: ${response.status} ${response.statusText}`
    );
  }

  // The controller returns a plain String, not JSON (HTTP 201)
  return response.text();
}
