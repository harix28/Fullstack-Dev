import { mockSchemes } from '@/data/mockSchemes';
import { API_ENDPOINTS, apiRequest } from '@/services/api';
import catalogue from '../../knowledge/schemes.json';
// In-memory mutable copy so save toggles persist across calls during a session
let schemesStore = mockSchemes.map((s) => ({ ...s }));
// ─── Helpers ─────────────────────────────────────────────────────────────────
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const normalizeScheme = (scheme) => {
    const title = scheme.title || scheme.name || 'Government scheme';
    const tags = scheme.tags || scheme.benefits || [];
    const searchable = `${title} ${scheme.description || ''} ${tags.join(' ')}`.toLowerCase();
    let category = scheme.category;
    if (!category) {
        if (/scholarship|student|education|post matric/.test(searchable)) category = 'education';
        else if (/loan|mudra|startup|entrepreneur|msme/.test(searchable)) category = 'financial';
        else if (/farmer|kisan|agriculture/.test(searchable)) category = 'agriculture';
        else if (/health|ayushman|hospital/.test(searchable)) category = 'health';
        else if (/housing|awas|solar/.test(searchable)) category = 'housing';
        else if (/women|woman|girl/.test(searchable)) category = 'women';
        else if (/skill|training|apprentice/.test(searchable)) category = 'skill_development';
        else if (/pension|social security/.test(searchable)) category = 'social_welfare';
        else category = 'other';
    }
    return {
        ...scheme,
        title,
        ministry: scheme.ministry || scheme.department || 'Government of India',
        state: scheme.state?.toLowerCase().includes('central') ? 'Central' : scheme.state,
        category,
        tags,
        deadline: scheme.deadline || scheme.openUntil || 'Open / Rolling',
        matchPercentage: scheme.matchPercentage || 50,
    };
};
// ─── Schemes Service ─────────────────────────────────────────────────────────
/**
 * Fetch all schemes, optionally filtered.
 *
 * Future: GET to API_ENDPOINTS.schemes.list with query params
 */
export const getSchemes = async (filters) => {
    const params = new URLSearchParams();
    if (filters?.search) params.set('q', filters.search);
    if (filters?.category) params.set('category', filters.category);
    if (filters?.state) params.set('state', filters.state);
    try {
        const result = await apiRequest(`${API_ENDPOINTS.schemes.list}?${params.toString()}`);
        return result.items.map(normalizeScheme);
    } catch {
        const search = (filters?.search || '').toLowerCase();
        const category = filters?.category;
        const state = (filters?.state || '').toLowerCase();
        return catalogue.map(normalizeScheme).filter(item =>
            (!search || JSON.stringify(item).toLowerCase().includes(search)) &&
            (!category || item.category === category) &&
            (!state || (item.state || '').toLowerCase().includes(state)));
    }
};
/**
 * Fetch top recommended schemes for the logged-in user, sorted by matchPercentage.
 *
 * Future: GET to API_ENDPOINTS.schemes.recommended
 */
export const getRecommendedSchemes = async () => {
    await delay(400);
    return [...schemesStore]
        .sort((a, b) => (b.matchPercentage ?? 0) - (a.matchPercentage ?? 0))
        .slice(0, 6);
};
/**
 * Fetch a single scheme by its ID.
 * Throws if the scheme is not found.
 *
 * Future: GET to API_ENDPOINTS.schemes.detail(id)
 */
export const getSchemeById = async (id) => {
    try {
        const result = await apiRequest(API_ENDPOINTS.schemes.detail(encodeURIComponent(id)));
        return normalizeScheme(result.item);
    } catch (error) {
        const item = catalogue.find(entry => entry.id === id);
        if (!item) throw error;
        return normalizeScheme(item);
    }
};
/**
 * Toggle the isSaved flag for a scheme.
 * Returns the updated scheme.
 *
 * Future: POST to API_ENDPOINTS.schemes.save(id)
 */
export const saveScheme = async (id) => {
    await delay(200);
    const index = schemesStore.findIndex((s) => s.id === id);
    if (index === -1) {
        throw new Error(`Scheme with id "${id}" not found.`);
    }
    schemesStore[index] = {
        ...schemesStore[index],
        isSaved: !schemesStore[index].isSaved,
    };
    return { ...schemesStore[index] };
};
/**
 * Fetch all schemes that the user has saved.
 *
 * Future: GET to API_ENDPOINTS.schemes.list with saved=true param
 */
export const getSavedSchemes = async () => {
    await delay(300);
    return schemesStore.filter((s) => s.isSaved).map((s) => ({ ...s }));
};
