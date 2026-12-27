// resources/js/Hooks/useTheme.js
import { useState, useEffect, useCallback } from 'react';

function persist(key, value) {
    try { localStorage.setItem(key, value); } catch {}
}
function load(key, fallback) {
    try { return localStorage.getItem(key) ?? fallback; } catch { return fallback; }
}

export function useTheme() {
    const [theme,    setThemeState]    = useState(() => load('replika_theme', 'default'));
    const [accent,   setAccentState]   = useState(() => load('replika_accent', 'indigo'));
    const [font,     setFontState]     = useState(() => load('replika_font', 'Poppins'));
    const [fontSize, setFontSizeState] = useState(() => load('replika_fontSize', '14px'));

    // Apply to <html> whenever values change
    useEffect(() => {
        const html = document.documentElement;
        html.setAttribute('data-theme', theme);
        html.setAttribute('data-accent', accent);
        html.style.setProperty('--font-family', `${font}, sans-serif`);
        html.style.setProperty('--font-size-base', fontSize);
        document.body.style.fontFamily = `${font}, sans-serif`;
    }, [theme, accent, font, fontSize]);

    const setTheme = useCallback(v => { persist('replika_theme', v);    setThemeState(v);    }, []);
    const setAccent= useCallback(v => { persist('replika_accent', v);   setAccentState(v);   }, []);
    const setFont  = useCallback(v => { persist('replika_font', v);     setFontState(v);     }, []);
    const setFontSize = useCallback(v => { persist('replika_fontSize', v); setFontSizeState(v); }, []);

    return { theme, accent, font, fontSize, setTheme, setAccent, setFont, setFontSize };
}
