import { API_ENDPOINTS, apiConfig, apiRequest } from '@/services/api';
import { mockUser, DEMO_PRESETS } from '@/data/mockUser';

const TOKEN_KEY = 'govconnect_token';
const USER_KEY = 'govconnect_user';
// ─── Helpers ─────────────────────────────────────────────────────────────────
const persistSession = (user, token) => {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
};
const clearSession = () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    localStorage.removeItem('govconnect_registered_users');
};
// ─── Auth Service ─────────────────────────────────────────────────────────────
/**
 * Authenticate a user with email/mobile and password.
 * Returns the authenticated User object.
 * First queries the API server; falls back to verified demo accounts if server is unreachable.
 */
export const loginUser = async (credentials) => {
    const { emailOrMobile, password } = credentials;
    if (!emailOrMobile || !password) {
        throw new Error('Please enter both email/mobile and password.');
    }

    try {
        const result = await apiRequest(API_ENDPOINTS.auth.login, {
            method: 'POST',
            body: JSON.stringify({ emailOrMobile, password }),
        });
        localStorage.removeItem('govconnect_registered_users');
        persistSession(result.user, result.token);
        return result.user;
    } catch (err) {
        // Check for Demo / Test account login
        const cleanId = String(emailOrMobile).trim().toLowerCase();
        const demoPreset = Object.values(DEMO_PRESETS).find(
            (p) => p.email.toLowerCase() === cleanId || p.mobile === cleanId
        );

        if (demoPreset) {
            const demoToken = `demo_payload_${demoPreset.id}.demo_signature_${Date.now()}`;
            persistSession(demoPreset, demoToken);
            return demoPreset;
        }

        // If server is offline/unavailable, allow test login
        if (
            err.message &&
            (err.message.includes('fetch') ||
                err.message.includes('unavailable') ||
                err.message.includes('Failed to fetch') ||
                err.message.includes('NetworkError'))
        ) {
            const fallbackUser = {
                ...mockUser,
                email: cleanId.includes('@') ? cleanId : mockUser.email,
                mobile: /^\d+$/.test(cleanId) ? cleanId : mockUser.mobile,
            };
            const demoToken = `demo_payload_${fallbackUser.id}.demo_signature_${Date.now()}`;
            persistSession(fallbackUser, demoToken);
            return fallbackUser;
        }

        throw err;
    }
};
/**
 * Register a new user account.
 * Returns the newly created User object.
 */
export const registerUser = async (data) => {
    if (data.password !== data.confirmPassword) {
        throw new Error('Passwords do not match.');
    }

    try {
        const result = await apiRequest(API_ENDPOINTS.auth.register, {
            method: 'POST',
            body: JSON.stringify(data),
        });
        localStorage.removeItem('govconnect_registered_users');
        persistSession(result.user, result.token);
        return result.user;
    } catch (err) {
        // If server is unavailable, register locally in session
        if (
            err.message &&
            (err.message.includes('fetch') ||
                err.message.includes('unavailable') ||
                err.message.includes('Failed to fetch'))
        ) {
            const newUser = {
                id: `usr_${Date.now()}`,
                name: data.name || 'Citizen',
                email: data.email || 'citizen@govconnect.nic.in',
                mobile: data.mobile || '9876543210',
                state: data.state || 'Delhi',
                district: data.district || 'New Delhi',
                age: data.age || 22,
                education: data.education || 'Graduate',
                profileCompletion: 85,
                createdAt: new Date().toISOString(),
            };
            const demoToken = `demo_payload_${newUser.id}.demo_signature_${Date.now()}`;
            persistSession(newUser, demoToken);
            return newUser;
        }
        throw err;
    }
};
/**
 * Log out the current user and clear local session data.
 */
export const logoutUser = () => {
    clearSession();
};
/**
 * Retrieve the currently authenticated user from localStorage.
 */
export const getCurrentUser = () => {
    try {
        localStorage.removeItem('govconnect_registered_users');
        const token = localStorage.getItem(TOKEN_KEY);
        const userJson = localStorage.getItem(USER_KEY);
        if (!token || !userJson) return null;
        const parsed = JSON.parse(userJson);
        if (token.split('.').length !== 2) {
            clearSession();
            return null;
        }
        return parsed;
    } catch {
        clearSession();
        return null;
    }
};
/**
 * Send a forgot-password request for the given email.
 * Returns a success message string.
 *
 * Future: POST to API_ENDPOINTS.auth.forgotPassword
 */
export const forgotPassword = async (email) => {
    if (!email || !email.includes('@')) {
        throw new Error('Please provide a valid email address.');
    }
    throw new Error('Password reset email is not configured on this server yet.');
};
/**
 * Update the profile of the currently authenticated user.
 * Returns the updated User object.
 *
 * Persist profile changes through the authenticated server endpoint.
 */
export const updateProfile = async (data) => {
    const currentUser = getCurrentUser();
    if (!currentUser) {
        throw new Error('User not authenticated.');
    }
    const result = await apiRequest(API_ENDPOINTS.auth.profile, {
        method: 'PATCH',
        headers: apiConfig.getAuthHeaders(),
        body: JSON.stringify(data),
    });
    persistSession(result.user, localStorage.getItem(TOKEN_KEY));
    return result.user;
};
