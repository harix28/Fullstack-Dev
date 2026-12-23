import { mockJobs } from '@/data/mockJobs';
import { API_ENDPOINTS, apiRequest } from '@/services/api';
import catalogue from '../../knowledge/jobs.json';
// In-memory mutable copy so save toggles persist across calls during a session
let jobsStore = mockJobs.map((j) => ({ ...j }));
// ─── Helpers ─────────────────────────────────────────────────────────────────
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const normalizeJob = (job) => {
    const title = job.title || 'Government vacancy';
    const organization = job.organization || job.department || 'Government of India';
    const categoryText = `${title} ${organization} ${job.department || ''}`.toLowerCase();
    let category = job.category;
    if (!category) {
        if (/bank|sbi|ibps|rbi/.test(categoryText)) category = 'banking';
        else if (/railway|rrb/.test(categoryText)) category = 'railways';
        else if (/defence|defense|army|navy|air force/.test(categoryText)) category = 'defence';
        else if (/police|constable|sub-inspector/.test(categoryText)) category = 'police';
        else if (/state psc|uppsc|bpsc|mpsc/.test(categoryText)) category = 'state_govt';
        else if (/teacher|teaching|education/.test(categoryText)) category = 'teaching';
        else if (/medical|nurse|health|aiims/.test(categoryText)) category = 'medical';
        else if (/scientist|engineering|isro|drdo|nic|psu/.test(categoryText)) category = 'engineering';
        else if (/upsc|civil service|administrative/.test(categoryText)) category = 'administrative';
        else category = 'central_govt';
    }
    return {
        ...job,
        title,
        organization,
        department: job.department || job.organization || '',
        location: job.location || job.state || 'India',
        qualification: job.qualification || [],
        tags: job.tags || job.skills || [],
        category,
        payScale: job.payScale || job.salary || 'Refer to official notification',
        applicationDeadline: job.applicationDeadline || job.deadline || '',
        matchPercentage: job.matchPercentage || 50,
    };
};
// ─── Jobs Service ─────────────────────────────────────────────────────────────
/**
 * Fetch all jobs, optionally filtered.
 *
 * Future: GET to API_ENDPOINTS.jobs.list with query params
 */
export const getJobs = async (filters) => {
    const params = new URLSearchParams();
    if (filters?.search) params.set('q', filters.search);
    if (filters?.category) params.set('category', filters.category);
    if (filters?.state) params.set('state', filters.state);
    try {
        const result = await apiRequest(`${API_ENDPOINTS.jobs.list}?${params.toString()}`);
        return result.items.map(normalizeJob);
    } catch {
        const search = (filters?.search || '').toLowerCase();
        const state = (filters?.state || '').toLowerCase();
        return catalogue.map(normalizeJob).filter(item =>
            (!search || JSON.stringify(item).toLowerCase().includes(search)) &&
            (!filters?.category || item.category === filters.category) &&
            (!state || (item.state || '').toLowerCase().includes(state)));
    }
};
/**
 * Fetch top recommended jobs for the logged-in user, sorted by matchPercentage.
 *
 * Future: GET to API_ENDPOINTS.jobs.recommended
 */
export const getRecommendedJobs = async () => {
    await delay(400);
    return [...jobsStore]
        .sort((a, b) => (b.matchPercentage ?? 0) - (a.matchPercentage ?? 0))
        .slice(0, 5);
};
/**
 * Fetch a single job by its ID.
 * Throws if the job is not found.
 *
 * Future: GET to API_ENDPOINTS.jobs.detail(id)
 */
export const getJobById = async (id) => {
    try {
        const result = await apiRequest(API_ENDPOINTS.jobs.detail(encodeURIComponent(id)));
        return normalizeJob(result.item);
    } catch (error) {
        const item = catalogue.find(entry => entry.id === id);
        if (!item) throw error;
        return normalizeJob(item);
    }
};
/**
 * Toggle the isSaved flag for a job.
 * Returns the updated job.
 *
 * Future: POST to API_ENDPOINTS.jobs.save(id)
 */
export const saveJob = async (id) => {
    await delay(200);
    const index = jobsStore.findIndex((j) => j.id === id);
    if (index === -1) {
        throw new Error(`Job with id "${id}" not found.`);
    }
    jobsStore[index] = {
        ...jobsStore[index],
        isSaved: !jobsStore[index].isSaved,
    };
    return { ...jobsStore[index] };
};
/**
 * Fetch all jobs that the user has saved.
 *
 * Future: GET to API_ENDPOINTS.jobs.list with saved=true param
 */
export const getSavedJobs = async () => {
    await delay(300);
    return jobsStore.filter((j) => j.isSaved).map((j) => ({ ...j }));
};
