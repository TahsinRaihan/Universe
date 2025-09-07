import type { PageServerLoad, Actions } from './$types';
import * as suggestionsRepository from '$lib/repositories/suggestionsRepository';
import { submitSuggestion } from '$lib/services/suggestionsService';

export const load: PageServerLoad = async ({ locals }) => {
    const { supabase } = locals;
    const suggestions = await suggestionsRepository.getSuggestions(supabase);
    return { suggestions };
};

export const actions: Actions = {
    default: async ({ request, locals }) => {
        const formData = await request.formData();
        const title = formData.get('title') as string;
        const description = formData.get('description') as string;
        const category = formData.get('category') as string;

        if (!title) {
            return {
                success: false,
                message: 'Title is required.'
            };
        }

        const { error } = await submitSuggestion(locals.supabase, title, description, category);

        if (error) {
            return {
                success: false,
                message: error.message
            };
        }

        return {
            success: true
        };
    }
};