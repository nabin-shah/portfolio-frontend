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

const API_BASE_URL = '/api';

/**
 * Fallback seed data — real engineering projects used when the
 * backend is unreachable or returns an empty project list.
 */
const SEED_PROJECTS = [
  {
    id: 1,
    title: 'Self-Hosted Full-Stack Portfolio & Linux Server',
    bulletPoints: [
      'Engineered a full-stack web application utilizing Java Spring Boot 3 REST APIs and a responsive React 19 interface.',
      'Provisioned and deployed a Linux server (Lenovo ThinkCentre M720q) running a PostgreSQL database.',
      'Configured Cloudflare Tunnels to securely route public domain traffic to the local application without opening router firewall ports or exposing local IPs.'
    ],
    techStack: 'Java 17, Spring Boot 3, React 19, PostgreSQL, Cloudflare Tunnels, Bare-Metal Linux, Vite',
    githubUrl: 'https://github.com/nabin-shah/portfolio-frontend',
    liveDemoUrl: '/',
  },
  {
    id: 2,
    title: 'Multiplayer Typing Race Game with Score Tracking',
    bulletPoints: [
      'Built a multithreaded command-line typing game in Java utilizing Socket programming for real-time concurrent client sessions.',
      'Implemented strict thread synchronization mechanisms across shared server resources to ensure data consistency and smooth gameplay.',
      'Architected persistent player score tracking and user authentication backed by a relational database via JDBC.'
    ],
    techStack: 'Java, Multithreading, Socket Programming, JDBC, OOP',
    githubUrl: null, // no public repository yet: the Source Code button is hidden
    liveDemoUrl: null,
  },
  {
    id: 3,
    title: 'Predator vs. Predator AI Tournament Simulation',
    bulletPoints: [
      'Built and trained autonomous predator AI teams using Asynchronous Advantage Actor-Critic (A3C) reinforcement learning.',
      'Modeled complex survival mechanics and competitive behaviors inside a dynamic 100x100 simulation arena.',
      'Accelerated parallel training sessions and performance analysis utilizing PyTorch and NVIDIA CUDA GPU processing.'
    ],
    techStack: 'Python, PyTorch, CUDA, Machine Learning, Reinforcement Learning',
    githubUrl: 'https://github.com/nabin-shah/Predator-vs-Predator-Tournament-Simulation',
    liveDemoUrl: 'https://nabin-shah.github.io/Predator-vs-Predator-Tournament-Simulation/',
  },
  {
    id: 6,
    title: 'N-Queens Backtracking Visualizer',
    bulletPoints: [
      'Built an interactive visualizer that animates recursive backtracking for the N-Queens problem on boards from 4×4 to 10×10, with step-by-step mode, speed control and live counters for checks, backtracks and solutions.',
      'Ported the original Java Swing application to a standalone browser version, using a JavaScript generator that separates the search algorithm from the animation.',
      'Verified correctness with automated tests against known solution counts, such as the 92 solutions of the classic 8-queens puzzle.'
    ],
    techStack: 'Java, Swing, JavaScript, Algorithms, Backtracking, Recursion',
    githubUrl: 'https://github.com/nabin-shah/NQueens-problems-with-GUI-Backtracking-',
    liveDemoUrl: 'https://nabin-shah.github.io/NQueens-problems-with-GUI-Backtracking-/',
  },
  {
    id: 4,
    title: 'ESP32 Real-Time Environmental IoT Monitor',
    bulletPoints: [
      'Developed an ESP32 microcontroller system for live environmental monitoring, optimizing C/C++ firmware for wireless sensor telemetry.',
      'Built a responsive web interface (HTML/CSS/JS) for real-time data visualization and remote device control.',
      'Integrated RESTful APIs and MQTT protocols for reliable, low-latency sensor-to-cloud data transmission.'
    ],
    techStack: 'C/C++, RESTful APIs, HTML/CSS/JS, MQTT, Embedded Systems',
    githubUrl: null, // no public repository yet: the Source Code button is hidden
    liveDemoUrl: null,
  },
  {
    id: 5,
    title: 'Cinemaform: 3D Home Theater Planner',
    bulletPoints: [
      'Built an interactive 3D room planner in React and Three.js where users drag the listening seat, projector and front speakers, and inspect the room from seat height.',
      'Implemented a layout engine that scores listening positions on viewing angle, sightlines, projector throw and speaker placement, with live warnings and one-click "Optimize placement".',
      'Added local saving, JSON import/export and a printable floorplan report; the calculations are covered by automated tests and deployed to GitHub Pages with GitHub Actions.'
    ],
    techStack: 'React, Three.js, React Three Fiber, Zustand, Vite, GitHub Actions',
    githubUrl: 'https://github.com/nabin-shah/Room-Design-Cinema-',
    liveDemoUrl: 'https://nabin-shah.github.io/Room-Design-Cinema-/',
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

    // Spring returns description/liveUrl; older content uses bulletPoints/liveDemoUrl.
    return data.map((project) => ({
      ...project,
      bulletPoints: Array.isArray(project.bulletPoints) && project.bulletPoints.length
        ? project.bulletPoints
        : (project.description || '').split(/\r?\n/).map((line) => line.trim()).filter(Boolean),
      liveDemoUrl: project.liveDemoUrl || project.liveUrl || null,
    }));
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

/**
 * ── AUTHENTICATION & ADMIN SECURE ENDPOINTS ─────────────────────
 */

/**
 * Logs in the admin user and stores the JWT securely in local storage.
 * @param {string} username 
 * @param {string} password 
 * @returns {Promise<Object>} The response payload containing token and expiresIn.
 */
export async function publicLogin(username, password) {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ username, password }),
  });

  if (!response.ok) {
    throw new Error('Invalid credentials');
  }

  const data = await response.json();
  
  // Persist token in local storage
  if (data.token) {
    localStorage.setItem('authToken', data.token);
  }

  return data;
}

/**
 * Helper to dynamically fetch the token and generate the Authorization header.
 * @returns {Object} Headers object including Bearer token if it exists.
 */
export function getAuthorizedHeaders() {
  const token = localStorage.getItem('authToken');
  if (token) {
    return {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    };
  }
  return { 'Content-Type': 'application/json' };
}

/**
 * Retrieves secured contact messages for the admin dashboard.
 * Uses the getAuthorizedHeaders() interceptor block.
 * @returns {Promise<Array>} Array of message objects.
 */
export async function getAdminMessages() {
  const response = await fetch(`${API_BASE_URL}/admin/messages`, {
    method: 'GET',
    headers: getAuthorizedHeaders()
  });

  if (response.status === 401 || response.status === 403) {
    throw new Error('Unauthorized');
  }

  if (!response.ok) {
    throw new Error(`Failed to fetch messages: ${response.statusText}`);
  }

  return response.json();
}

/**
 * Deletes a secured contact message by ID.
 * @param {number} id - The ID of the message to delete.
 * @returns {Promise<void>} Resolves on success.
 */
export async function deleteAdminMessage(id) {
  const response = await fetch(`${API_BASE_URL}/admin/messages/${id}`, {
    method: 'DELETE',
    headers: getAuthorizedHeaders()
  });

  if (response.status === 401 || response.status === 403) {
    throw new Error('Unauthorized');
  }

  if (!response.ok) {
    throw new Error(`Failed to delete message: ${response.statusText}`);
  }
}

/**
 * Sends a direct reply to a contact message.
 * @param {number} id - The ID of the message to reply to.
 * @param {string} subject - The subject of the reply.
 * @param {string} message - The body of the reply.
 * @returns {Promise<void>} Resolves on success.
 */
export async function replyToAdminMessage(id, subject, message) {
  const response = await fetch(`${API_BASE_URL}/admin/messages/${id}/reply`, {
    method: 'POST',
    headers: getAuthorizedHeaders(),
    body: JSON.stringify({ subject, message })
  });

  if (response.status === 401 || response.status === 403) {
    throw new Error('Unauthorized');
  }

  if (!response.ok) {
    const errorBody = await response.json().catch(() => null);
    throw new Error(errorBody?.message || `Failed to send reply: ${response.statusText}`);
  }
}

/**
 * ── PHOTOGRAPHY endpoints ─────────────────────
 */

/**
 * Fetches all photos for the public gallery.
 * @returns {Promise<Array>} Array of photo objects
 */
export async function getPhotos() {
  const response = await fetch(`${API_BASE_URL}/photos`);
  if (!response.ok) {
    throw new Error(`Failed to load photos: ${response.status}`);
  }
  return response.json();
}

/**
 * Uploads a new photo using multipart/form-data.
 * Content-Type is omitted from headers so the browser sets the boundary correctly.
 * @param {FormData} formData
 * @returns {Promise<Object>} The saved photo object
 */
export async function uploadPhoto(formData, onProgress) {
  const headers = getAuthorizedHeaders();
  delete headers['Content-Type']; // Crucial for multipart forms!

  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', `${API_BASE_URL}/admin/photos`);

    // Set headers (except Content-Type which is handled by the browser)
    for (const [key, value] of Object.entries(headers)) {
      xhr.setRequestHeader(key, value);
    }

    // Upload progress event
    if (xhr.upload && onProgress) {
      xhr.upload.onprogress = (event) => {
        if (event.lengthComputable) {
          const percentComplete = Math.round((event.loaded / event.total) * 100);
          onProgress(percentComplete);
        }
      };
    }

    xhr.onload = () => {
      if (xhr.status === 401 || xhr.status === 403) {
        reject(new Error('Unauthorized'));
      } else if (xhr.status >= 200 && xhr.status < 300) {
        try {
          const data = JSON.parse(xhr.responseText);
          resolve(data);
        } catch (e) {
          resolve(xhr.responseText);
        }
      } else {
        reject(new Error(`Failed to upload photo: ${xhr.statusText}`));
      }
    };

    xhr.onerror = () => {
      reject(new Error('Network error during upload'));
    };

    xhr.send(formData);
  });
}

/**
 * Deletes a photo securely.
 * @param {number} id
 */
export async function deletePhoto(id) {
  const response = await fetch(`${API_BASE_URL}/admin/photos/${id}`, {
    method: 'DELETE',
    headers: getAuthorizedHeaders()
  });

  if (response.status === 401 || response.status === 403) {
    throw new Error('Unauthorized');
  }

  if (!response.ok) {
    throw new Error(`Failed to delete photo: ${response.statusText}`);
  }
}
