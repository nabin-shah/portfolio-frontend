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
    title: 'Multiplayer Typing Race Game',
    description:
      'A multithreaded command-line typing game supporting real-time concurrent user sessions and persistent SQL score tracking with strict thread synchronization.',
    techStack: 'Java, Multithreading, Socket Programming, JDBC, OOP',
    githubUrl: 'https://github.com',
    liveDemoUrl: null,
  },
  {
    id: 2,
    title: 'Predator vs. Predator AI Tournament Simulation',
    description:
      'Modeled survival mechanics and trained autonomous agents via Asynchronous Advantage Actor-Critic (A2C) in a dynamic 100×100 arena using parallel GPU acceleration.',
    techStack: 'Python, PyTorch, CUDA, Machine Learning',
    githubUrl: 'https://github.com',
    liveDemoUrl: null,
  },
  {
    id: 3,
    title: 'Personalized Room Design Web App',
    description:
      'A responsive web app for browsing room design suggestions and layout customization backed by a secure relational database with full-stack authentication.',
    techStack: 'React.js, MySQL, Local Storage, Full-Stack Auth',
    githubUrl: 'https://github.com',
    liveDemoUrl: 'https://example.com',
  },
  {
    id: 4,
    title: 'ESP32 Real-Time Environmental IoT Monitor',
    description:
      'Embedded firmware and cloud-connected web interface for live sensor telemetry visualization with RESTful APIs and MQTT communication.',
    techStack: 'C/C++, RESTful APIs, HTML/CSS/JS, MQTT',
    githubUrl: 'https://github.com',
    liveDemoUrl: null,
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
