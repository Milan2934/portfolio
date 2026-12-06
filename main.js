// Site wide cursor
const site_wide_cursor = document.querySelector('.custom-cursor.site-wide');

document.addEventListener('mouseenter', () => {
	site_wide_cursor.style.display = 'block';
});

document.addEventListener('mouseleave', () => {
	site_wide_cursor.style.display = 'none';
});

document.addEventListener('mousemove', TrackCursor);
document.addEventListener('mousedown', () => site_wide_cursor.classList.add('active'));
document.addEventListener('mouseup', () => site_wide_cursor.classList.remove('active'));

function TrackCursor(event) {
	const w = site_wide_cursor.clientWidth;
	const h = site_wide_cursor.clientHeight;

	site_wide_cursor.style.transform = 
		`translate(${event.clientX - w/2}px, ${event.clientY - h/2}px)`;
}

document.querySelectorAll('.titel').forEach(element => {
  element.innerHTML = element.textContent
    .split('')
    .map(letter => `<span class="letter">${letter === ' ' ? '&nbsp;' : letter}</span>`)
    .join('');
});

document.querySelectorAll('.letter').forEach(letter => {
  letter.addEventListener('mouseenter', () => {
    letter.classList.add('pop');
  });

  letter.addEventListener('animationend', () => {
    letter.classList.remove('pop');
  });
});