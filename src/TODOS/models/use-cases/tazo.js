// Este archivo de Tazo, son todas las modificaciones que no tiene el cursos de fernando Herrera!

export let keyTazo = Math.floor(Math.random() * 9);

export const set_Tazo_title = () => {
        const h1 = document.querySelector('h1');
        const lastKeyTazo = Number(localStorage.getItem('keyTazo'));

        if (!h1) throw new Error('Title element not found');

        while (keyTazo === lastKeyTazo) {
                keyTazo = Math.floor(Math.random() * 9);
        }

        switch (keyTazo) { 
            case 0:
                h1.textContent = 'Tareas:';
                break;
            case 1:
                h1.textContent = 'Hey Tazo! Everything aight?';
                break;
            case 2:
                h1.textContent = 'What do you have in mind, Tazo?';
                break;
            case 3: 
                h1.textContent = 'Synx-Null is coming soon!';
                break;
            case 4: 
                h1.textContent = 'Broken Secrets TODO here!';
                break;
            case 5: 
                h1.textContent = `8/8/28 => 20/12/26 decayedTeam.push('VEE-X3L')`;
                break;
            case 6:
                h1.textContent = 'Any ideas for Decayed Reality?';
                break;
            case 7: 
                h1.textContent = 'WITHER STORM';
                break;
            case 8:
                h1.textContent = 'Add Persom ideas of CWSMBP here!';
                break;
            default:
                throw new Error(`Invalid title key: ${keyTazo}`);
        }

        localStorage.setItem('keyTazo', keyTazo);
};

const setTheme = (theme) => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
};

export const init_Theme = () => {
        const toggle_btn = document.querySelector('#theme-btn');
        if (!toggle_btn) throw new Error('Theme button not found');

        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'light' || savedTheme === 'dark') {
                setTheme(savedTheme);
        } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
                setTheme('dark');
        } else {
                setTheme('light');
        }

        toggle_btn.addEventListener('click', () => {
                const currentTheme = document.documentElement.getAttribute('data-theme');
                setTheme(currentTheme === 'dark' ? 'light' : 'dark');
        });
};