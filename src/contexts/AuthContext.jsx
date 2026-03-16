import React, { createContext, useState, useEffect, useContext } from 'react';
import { useSupabase } from './SupabaseContext';
import { toast } from '@/components/ui/use-toast';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const { supabase } = useSupabase();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [userRole, setUserRole] = useState(null);

    const fetchUserRole = async (currentUser) => {
        if (!currentUser) {
            setUserRole(null);
            return null;
        }
        try {
            const { data, error } = await supabase
                .from('user_profiles')
                .select('role')
                .eq('id', currentUser.id)
                .single();

            if (error) {
                if (error.code !== 'PGRST116') { // Ignore 'exact one row' error if profile doesn't exist yet
                    throw error;
                }
            }
            
            const role = data ? data.role : null;
            setUserRole(role);
            return role;
        } catch (error) {
            console.error('Error fetching user role:', error);
            setUserRole(null);
            return null;
        }
    };

    useEffect(() => {
        const initializeAuth = async () => {
            const { data: { session } } = await supabase.auth.getSession();
            const currentUser = session ? session.user : null;
            setUser(currentUser);
            if (currentUser) {
                await fetchUserRole(currentUser);
            }
            setLoading(false);
        };

        initializeAuth();

        const { data: authListener } = supabase.auth.onAuthStateChange(
            async (event, session) => {
                const currentUser = session ? session.user : null;
                setUser(currentUser);
                if (currentUser) {
                    await fetchUserRole(currentUser);
                } else {
                    setUserRole(null);
                }
                setLoading(false);
            }
        );

        return () => {
            authListener.subscription.unsubscribe();
        };
    }, [supabase]);

    const signIn = async (email, password) => {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) return { user: null, role: null, error };

        const role = await fetchUserRole(data.user);
        return { user: data.user, role, error: null };
    };

    const value = {
        user,
        loading,
        userRole,
        signIn,
        signOut: () => supabase.auth.signOut(),
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};