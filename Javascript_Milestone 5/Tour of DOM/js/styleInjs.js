const sections = document.querySelectorAll('section');
for(const section of sections){
    section.style.border = '2px solid purple';
    section.style.marginBottom = '10px';
    section.style.borderRadius = '10px';
    section.style.padding = '10px';
    section.style.backgroundColor = '#f0f0f0';
}

const placesContainer = document.getElementById('places-container');
placesContainer.style.backgroundColor = '#e0ffe0';
placesContainer.style.padding = '15px';
placesContainer.style.borderRadius = '8px';
