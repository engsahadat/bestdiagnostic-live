import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const SiteContext = createContext();

export function SiteProvider({ children }) {
    const [data, setData] = useState({
        settings: {},
        services: [],
        directors: [],
        gallery: [],
        loading: true,
        error: null
    });

    const fetchBootData = async (silent = false) => {
        const startTime = Date.now();
        if (!silent) {
            setData(prev => ({ ...prev, loading: true }));
        }
        try {
            const res = await axios.get('/api/boot');
            
            if (!silent) {
                const elapsed = Date.now() - startTime;
                const remaining = Math.max(0, 1000 - elapsed);
                if (remaining > 0) {
                    await new Promise(resolve => setTimeout(resolve, remaining));
                }
            }

            setData({
                settings: res.data.settings || {},
                services: res.data.services || [],
                directors: res.data.directors || [],
                gallery: res.data.gallery || [],
                loading: false,
                error: null
            });
        } catch (err) {
            console.error("Failed to load site boot data:", err);
            setData(prev => ({ ...prev, loading: false, error: err }));
        }
    };

    useEffect(() => {
        fetchBootData(false);
    }, []);

    return (
        <SiteContext.Provider value={{ ...data, refresh: () => fetchBootData(true) }}>
            {children}
        </SiteContext.Provider>
    );
}

export function useSite() {
    return useContext(SiteContext);
}
