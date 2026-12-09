(function() {
    'use strict';

    // Sans choix enregistré, le thème suit celui de l'OS (et ses changements) ;
    // un clic bascule clair/sombre et mémorise le choix.
    const STORAGE_KEY = 'theme-preference';
    const media = window.matchMedia('(prefers-color-scheme: dark)');

    function storedTheme() {
        const theme = localStorage.getItem(STORAGE_KEY);
        return theme === 'light' || theme === 'dark' ? theme : null;
    }

    function currentTheme() {
        return storedTheme() || (media.matches ? 'dark' : 'light');
    }

    function applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        const button = document.getElementById('theme-toggle');
        if (button) {
            const label = theme === 'dark' ? 'Passer en mode clair' : 'Passer en mode sombre';
            button.setAttribute('aria-label', label);
            button.setAttribute('title', label);
        }
    }

    // Appliqué dès le <head> pour éviter un flash du mauvais thème
    applyTheme(currentTheme());

    media.addEventListener('change', function() {
        if (!storedTheme()) applyTheme(currentTheme());
    });

    document.addEventListener('DOMContentLoaded', function() {
        const button = document.getElementById('theme-toggle');
        if (!button) return;
        applyTheme(currentTheme());
        button.addEventListener('click', function() {
            const next = currentTheme() === 'dark' ? 'light' : 'dark';
            localStorage.setItem(STORAGE_KEY, next);
            applyTheme(next);
        });
    });
})();
