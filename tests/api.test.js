import { test, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import * as api from '../src/services/api.js';

// Contract fixtures follow the Spring controllers and entities. No real messages,
// emails, photos, or credentials are sent to a server by these tests.
const originalFetch = globalThis.fetch;
const originalStorage = globalThis.localStorage;
const originalXHR = globalThis.XMLHttpRequest;
let requests;
let response;
beforeEach(() => {
  requests = [];
  response = new Response('[]');
  const storage = new Map();
  globalThis.localStorage = {
    getItem: (key) => storage.get(key) ?? null,
    setItem: (key, value) => storage.set(key, value),
  };
  globalThis.fetch = async (url, options = {}) => {
    requests.push({ url, ...options });
    return response;
  };
});
afterEach(() => {
  globalThis.fetch = originalFetch;
  globalThis.localStorage = originalStorage;
  globalThis.XMLHttpRequest = originalXHR;
});

test('Spring project descriptions, technology strings, and demo URLs reach the cards', async () => {
  response = Response.json([{ id: 17, title: 'Server project', description: 'First paragraph\nSecond paragraph', techStack: 'Java, React', githubUrl: 'https://example.org/source', liveUrl: 'https://example.org/demo' }]);
  const [project] = await api.getProjects();
  assert.equal(requests[0].url, '/api/projects');
  assert.deepEqual(project.bulletPoints, ['First paragraph', 'Second paragraph']);
  assert.equal(project.liveDemoUrl, 'https://example.org/demo');
  assert.equal(project.techStack, 'Java, React');
  response = Response.json([{ id: 18, bulletPoints: ['Existing content'], liveDemoUrl: '/', techStack: ['React'] }]);
  assert.deepEqual((await api.getProjects())[0].bulletPoints, ['Existing content']);
});

test('contact sends the Java field names and accepts a 201 plain-text response', async () => {
  const payload = { senderName: 'Test', senderEmail: 'test@example.org', messageBody: 'Contract check' };
  response = new Response('Message received successfully.', { status: 201 });
  assert.equal(await api.sendContactMessage(payload), 'Message received successfully.');
  assert.equal(requests[0].url, '/api/contact');
  assert.equal(requests[0].method, 'POST');
  assert.equal(requests[0].headers['Content-Type'], 'application/json');
  assert.deepEqual(JSON.parse(requests[0].body), payload);
  response = Response.json({ message: 'Invalid email' }, { status: 400 });
  await assert.rejects(api.sendContactMessage(payload), /Invalid email/);
  response = new Response('Gateway unavailable', { status: 502 });
  await assert.rejects(api.sendContactMessage(payload), /502/);
});

test('login persists the returned JWT and rejects invalid credentials', async () => {
  response = Response.json({ token: 'test-token', expiresIn: 3600 });
  await api.publicLogin('test-admin', 'test-password');
  assert.equal(requests[0].url, '/api/auth/login');
  assert.equal(requests[0].method, 'POST');
  assert.deepEqual(JSON.parse(requests[0].body), { username: 'test-admin', password: 'test-password' });
  assert.equal(localStorage.getItem('authToken'), 'test-token');
  assert.equal(api.getAuthorizedHeaders().Authorization, 'Bearer test-token');
  response = new Response(null, { status: 401 });
  await assert.rejects(api.publicLogin('wrong', 'wrong'), /Invalid credentials/);
});

test('admin messages, replies, and deletions preserve endpoint and JWT contracts', async () => {
  localStorage.setItem('authToken', 'test-token');
  response = Response.json([{ id: 7, senderName: 'Test', senderEmail: 'test@example.org', messageBody: 'Hello', createdAt: '2026-11-04T12:00:00' }]);
  assert.equal((await api.getAdminMessages())[0].id, 7);
  response = new Response(null, { status: 200 });
  await api.replyToAdminMessage(7, 'Subject', 'Reply');
  response = new Response(null, { status: 204 });
  await api.deleteAdminMessage(7);
  await api.deletePhoto(9);
  assert.deepEqual(requests.map(({ url, method }) => [url, method]), [
    ['/api/admin/messages', 'GET'], ['/api/admin/messages/7/reply', 'POST'],
    ['/api/admin/messages/7', 'DELETE'], ['/api/admin/photos/9', 'DELETE'],
  ]);
  assert.deepEqual(JSON.parse(requests[1].body), { subject: 'Subject', message: 'Reply' });
  for (const request of requests) assert.equal(request.headers.Authorization, 'Bearer test-token');
});

test('secured operations reject expired or forbidden tokens and server errors', async () => {
  for (const status of [401, 403, 500]) {
    for (const operation of [() => api.getAdminMessages(), () => api.deleteAdminMessage(7), () => api.replyToAdminMessage(7, 'Subject', 'Reply'), () => api.deletePhoto(9)]) {
      response = new Response(null, { status });
      await assert.rejects(operation, status === 500 ? /Failed/ : /Unauthorized/);
    }
  }
});

test('gallery preserves backend upload URLs and distinguishes errors from an empty gallery', async () => {
  const photo = { id: 9, title: 'Test photo', cameraSettings: '50mm', imageUrl: '/uploads/photos/test.jpg', uploadedAt: '2026-11-04T12:00:00' };
  response = Response.json([photo]);
  assert.deepEqual(await api.getPhotos(), [photo]);
  assert.equal(requests[0].url, '/api/photos');
  response = Response.json([]);
  assert.deepEqual(await api.getPhotos(), []);
  response = new Response(null, { status: 500 });
  await assert.rejects(api.getPhotos(), /500/);
});

test('photo uploads retain multipart boundaries, JWT, progress, and error handling', async () => {
  let xhr;
  globalThis.XMLHttpRequest = class {
    constructor() { xhr = this; this.headers = {}; this.upload = {}; }
    open(method, url) { this.method = method; this.url = url; }
    setRequestHeader(key, value) { this.headers[key] = value; }
    send(body) { this.body = body; }
  };
  localStorage.setItem('authToken', 'test-token');
  const form = new FormData();
  form.append('file', new Blob(['test'], { type: 'image/jpeg' }), 'test.jpg');
  form.append('title', 'Test photo');
  form.append('cameraSettings', '50mm');
  let progress;
  const pending = api.uploadPhoto(form, (value) => { progress = value; });
  assert.equal(xhr.url, '/api/admin/photos');
  assert.equal(xhr.method, 'POST');
  assert.deepEqual(xhr.headers, { Authorization: 'Bearer test-token' });
  assert.equal(xhr.body, form);
  xhr.upload.onprogress({ lengthComputable: true, loaded: 50, total: 100 });
  assert.equal(progress, 50);
  xhr.status = 201;
  xhr.responseText = JSON.stringify({ id: 9, imageUrl: '/uploads/photos/test.jpg' });
  xhr.onload();
  assert.equal((await pending).id, 9);
  for (const status of [401, 403, 500]) {
    const rejected = api.uploadPhoto(form);
    xhr.status = status;
    xhr.onload();
    await assert.rejects(rejected, status === 500 ? /Failed/ : /Unauthorized/);
  }
  const disconnected = api.uploadPhoto(form);
  xhr.onerror();
  await assert.rejects(disconnected, /Network error/);
});
