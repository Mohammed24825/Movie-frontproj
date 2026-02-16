document.addEventListener('DOMContentLoaded', function() 
{
    let urlaim = new URLSearchParams(window.location.search);
    let movieid = urlaim.get('id');
    
    if (!movieid || !moviesData[movieid]) 
    {
        alert('Movie not found!');
        window.location.href = 'index.html';
        return;
    }
    
    let movie = moviesData[movieid];
    
    let herosection = document.getElementById('hero-section');
    if (herosection) 
    {
        herosection.style.backgroundImage = `linear-gradient(to right, #05070a 10%, rgba(5, 7, 10, 0.4) 50%, transparent 100%), url('${movie.bgImage}')`;
        herosection.style.backgroundSize = 'cover';
        herosection.style.backgroundPosition = 'center top';
    }
    
    let moviename = document.getElementById('movie-title');
    if (moviename) 
    {
        moviename.textContent = movie.title;
    }
    
    let moviedate = document.getElementById('movie-meta');
    if (moviedate) 
    {
        let stars = genstars(movie.rating);
        moviedate.innerHTML = `
            <span>${movie.duration}</span>
            <span class="separator">•</span>
            <span>${movie.year}-${movie.country}</span>
            <span class="rating">${stars}</span>
        `;
    }
    
    let synopsis = document.getElementById('synopsis');
    if (synopsis) 
    {
        synopsis.textContent = movie.synopsis;
    }
    
    let labelsec = document.getElementById('section-label');
    if (labelsec) 
    {
        labelsec.textContent = `about ${movie.title}`;
    }
    
    let genreTags = document.getElementById('genre-tags');
    if (genreTags) 
    {
        genreTags.innerHTML = movie.genres.map(genre => 
            `<span class="genre-tag">${genre}</span>`
        ).join('');
    }
    
    let herogallery = document.getElementById('hero-gallery');
    if (herogallery) 
    {
        herogallery.innerHTML = movie.gallery.map((img, index) => 
            `<div class="thumb-card"><img src="${img}" alt="Scene ${index + 1}"></div>`
        ).join('');
    }
    
    let castList = document.getElementById('cast-list');
    if (castList) 
    {
        castList.innerHTML = movie.cast.map(actor => 
            `<div class="cast-item" title="${actor.name}">
                <img src="${actor.image}" alt="${actor.name}">
            </div>`
        ).join('');
    }
    
    if (typeof lucide !== 'undefined') 
    {
        lucide.createIcons();
    }
});

function genstars(rating) 
{
    let starsHTML = '';
    for (let i = 1; i <= 5; i++) 
    {
        if (i <= rating) 
        {
            starsHTML += '<i data-lucide="star" class="star-fill"></i>';
        } 
        else 
        {
            starsHTML += '<i data-lucide="star"></i>';
        }
    }
    return starsHTML;
}