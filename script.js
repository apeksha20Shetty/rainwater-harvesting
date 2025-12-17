// let btn=document.querySelector('#btn');
// btn.addEventListener('click',()=>{
//     alert('JS is working');
// });
const form = document.querySelector('#register-form');

if (form) {
    form.addEventListener('click', function (event) {
        event.preventDefault();
        const name = document.getElementById('name') ? document.getElementById('name').value.trim() : '';
        const email = document.getElementById('email') ? document.getElementById('email').value.trim() : '';
        const password = document.getElementById('password') ? document.getElementById('password').value.trim() : '';

        let notnull = true;
        if (name === '' && !email.includes('@') || password.length < 5) {
            alert('Enter the valid details');
            notnull = false;
        }
        if (notnull) {
            alert('Registration Successful!');
            form.reset();
        }
    });
}

const themeToggle = document.querySelector('#theme-toggle');
if (themeToggle) {
    const applyTheme = (isDark) => {
        document.body.classList.toggle('dark', isDark);
        themeToggle.textContent = isDark ? 'Light Mode' : 'Dark Mode';
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    };

    const saved = localStorage.getItem('theme');
    if (saved) {
        applyTheme(saved === 'dark');
    } else {
        const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
        applyTheme(prefersDark);
    }

    themeToggle.addEventListener('click', () => {
        const isDark = !document.body.classList.contains('dark');
        applyTheme(isDark);
    });
}
