document.addEventListener('DOMContentLoaded', function () 
{
    if (typeof lucide !== 'undefined') 
    {
        lucide.createIcons();
    }
    let links = document.querySelectorAll(".nav-links a");
    let curpage = window.location.pathname.split("/").pop();
    if (links.length > 0) 
    {
        links.forEach(link => 
        {
            if (link.getAttribute("href") === curpage) 
            {
                link.classList.add("active");
            }
        });
    }

    let usermenu = document.querySelector('.user-menu-wrapper');
    let userdrop = document.getElementById('user-dropdown');

    if (usermenu && userdrop) 
    {

        usermenu.addEventListener('click', (e) => 
        {
            e.stopPropagation();
            userdrop.classList.toggle('show');
        });

        document.addEventListener('click', () => 
        {
            userdrop.classList.remove('show');
        });

        userdrop.addEventListener('click', (e) => 
        {
            e.stopPropagation();
        });
    }

















    
/* SLIDER */
    let cards = document.querySelectorAll('.card');

    if (cards.length > 0) {

        let hero = document.getElementById('hero-bg');
        let title = document.getElementById('main-title');
        let backtext = document.getElementById('bg-text');
        let desc = document.getElementById('description');

        let curind = 0;

        function updslider() 
        {
            let card = cards[curind];
            if (!card) return;
            cards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');

            if (title) title.innerText = card.getAttribute('data-title') || '';
            if (backtext) backtext.innerText = card.getAttribute('data-bg') || '';
            if (desc) desc.innerText = card.getAttribute('data-desc') || '';

            let newimg = card.getAttribute('data-img');

            if (hero && newimg) 
            {
                hero.style.backgroundImage = `
                    linear-gradient(to top, #020617 15%, transparent 70%),
                    linear-gradient(to right, rgba(0,0,0,0.8) 20%, transparent 80%),
                    url('${newimg}')
                `;
            }

            curind = (curind + 1) % cards.length;
        }
        
        updslider();
        setInterval(updslider, 4000);
    }














    let pills = document.querySelectorAll('.genre-pill');

    if (pills.length > 0) 
    {
        pills.forEach(pill => 
        {
            pill.addEventListener('click', () => 
            {
                let active = document.querySelector('.genre-pill.active');
                if (active) active.classList.remove('active');
                pill.classList.add('active');
            });
        });
    }












    /* CHARACTERS BUTTON */
    let controlbutton = document.querySelector('.toggle-container');
    let actorsform = document.getElementById('actors-grid');
    let directorform = document.getElementById('directors-grid');
    let options = document.querySelectorAll('.toggle-option');

    if (controlbutton && actorsform && directorform && options.length > 0) {

        options.forEach(option => {

            option.addEventListener('click', () => {

                let type = option.getAttribute('data-type');

                options.forEach(opt => opt.classList.remove('active'));
                option.classList.add('active');

                if (type === 'directors') {
                    controlbutton.classList.add('directors-active');
                    actorsform.classList.remove('active');
                    directorform.classList.add('active');
                } else {
                    controlbutton.classList.remove('directors-active');
                    directorform.classList.remove('active');
                    actorsform.classList.add('active');
                }
            });
        });
    }

    /* PRICING PAGE */
    let pricingGrid = document.getElementById('pricing-grid');

    if (pricingGrid) {

        let subscriptionPlans = [
            { name: "Basic", time: "3 month", price: "15.140", suggested: false },
            { name: "Suggested", time: "6 month", price: "22.990", oldPrice: "24.990", suggested: true },
            { name: "Premium", time: "12 month", price: "35.199", suggested: false },
            { name: "Duo", time: "3 month", price: "19.500", suggested: false },
            { name: "Family", time: "6 month", price: "28.000", suggested: false },
            { name: "Pro", time: "12 month", price: "40.200", suggested: false },
            { name: "Mini", time: "1 month", price: "7.500", suggested: false },
            { name: "Silver", time: "12 month", price: "32.000", suggested: false },
            { name: "Gold", time: "24 month", price: "65.000", suggested: false }
        ];

        pricingGrid.innerHTML = subscriptionPlans.map(plan => `
            <div class="price-card ${plan.suggested ? 'suggested' : ''}">
                ${plan.suggested ? '<div class="badge-suggested">Suggested</div>' : ''}
                <div class="notch left"></div>
                <div class="notch right"></div>
                
                <div class="card-top">
                    <h3>${plan.name}</h3>
                    <p class="duration">${plan.time}</p>
                </div>
                
                <div class="card-bottom">
                    ${plan.oldPrice ? `<p class="old-price">$${plan.oldPrice}</p>` : ''}
                    <p class="price">$${plan.price}</p>
                    <ul class="features">
                        <li>• Cancel anytime</li>
                    </ul>
                    <button class="btn-continue">
                        <i data-lucide="shopping-bag"></i> CONTINUE
                    </button>
                </div>
            </div>
        `).join('');

        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
    }

    /* MOVIE CARDS CLICK HANDLER */
    let moviecard = document.querySelectorAll('.movie-card');
    
    if (moviecard.length > 0) 
    {
        moviecard.forEach(card => 
            {
            card.addEventListener('click', function() {
                let movieId = this.getAttribute('data-movie-id');
                if (movieId) 
                    {
                    window.location.href = `movie.html?id=${movieId}`;
                }
            });
            
            // Add pointer cursor to show it's clickable
            card.style.cursor = 'pointer';
            
            // Add hover effect
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-5px)';
                this.style.transition = 'transform 0.3s ease';
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0)';
            });
        });
    }

});