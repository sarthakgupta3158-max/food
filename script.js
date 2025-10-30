document.querySelector('.menu').addEventListener
    ('click', () => {
        document.querySelectorAll('.target').forEach((item)=> 
            {
            item.classList.toggle('change')
        })
    })

const icons = document.querySelectorAll('.section-1-icons i');
let i = 0;

setInterval(() => {
    icons.forEach(icon => icon.classList.remove('change')); // clear all
    icons[i].classList.add('change'); // add to current
    i = (i + 1) % icons.length; // move to next
}, 1000);
