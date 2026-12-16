// Vercel adapter: reuses the Worker's enquiry handler. Env vars (Vercel dashboard): RESEND_API_KEY, ENQUIRY_FROM, ENQUIRY_TO.
import worker from '../worker/index.js';
export default { fetch: (request) => worker.fetch(request, process.env) };
