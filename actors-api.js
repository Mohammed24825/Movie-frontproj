let actors = [
    'Tom Hanks', 'Will Smith', 'Dwayne Johnson', 'Jason Momoa', 'Gal Gadot', 'Morgan Freeman', 'Samuel L Jackson', 'Christian Bale', 'Angelina Jolie', 'Charlize Theron', 'Natalie Portman', 'Anne Hathaway', 'Emma Stone', 'Jennifer Aniston', 'Sandra Bullock', 'Julia Roberts', 'Amy Adams', 'Jessica Chastain', 'Emily Blunt', 'Lady Gaga', 'Rami Malek', 'Joaquin Phoenix'
];

let directors = [
    'Christopher Nolan', 'Steven Spielberg', 'Martin Scorsese', 'Quentin Tarantino','Tim Burton', 'Denis Villeneuve', 'Wes Anderson', 'Guillermo del Toro','Greta Gerwig', 'Yorgos Lanthimos','Ava DuVernay', 'Kathryn Bigelow','Sofia Coppola', 'Paul Thomas Anderson', 'Edgar Wright',
    
];

let actorscard = document.getElementById('actors-grid');
let directorscard = document.getElementById('directors-grid');
let loadingspin = document.getElementById('loading-spinner');

async function fetchPerson(name) 
{
    try 
    {
        let response = await fetch(`https://api.tvmaze.com/search/people?q=${encodeURIComponent(name)}`);
        let data = await response.json();
        
        if (data && data.length > 0) 
        {
            return data[0].person;
        }
        return null;
    } 
    catch (error) 
    {
        console.error(`Error fetching ${name}:`, error);
        return null;
    }
}

function charcard(person) 
{
    if (!person) return null;

    let card = document.createElement('div');
    card.className = 'char-card';
    let imgurl = person.image?.medium || person.image?.original || 'assets/placeholder.jpg';

    card.innerHTML = `
        <img src="${imgurl}" alt="${person.name}" onerror="this.src='assets/placeholder.jpg'">
        <p>${person.name}</p>
    `;
    return card;
}

async function actorsreturn() 
{
    actorscard.innerHTML = '';
    loadingspin.style.display = 'block';
    
    let countload = 0;
    let countaim = actors.length;
    
    for (let actorName of actors) 
    {
        if (countload >= countaim) break;
        
        let person = await fetchPerson(actorName);
        if (person && person.image) 
        {
            let card = charcard(person);
            if (card) 
            {
                actorscard.appendChild(card);
                countload++;
            }
        }
        
        await new Promise(resolve => setTimeout(resolve, 50));
    }
    loadingspin.style.display = 'none';
}

async function directorsreturn() 
{
    directorscard.innerHTML = '';
    
    let countload = 0;
    let countaim = directors.length;
    
    for (let directorname of directors) 
    {
        if (countload >= countaim) break;
        
        let person = await fetchPerson(directorname);
        if (person && person.image) 
        {
            let card = document.createElement('div');
            card.className = 'char-card';
            let imgurl = person.image?.medium || person.image?.original || 'assets/placeholder.jpg';
            
            card.innerHTML = `
                <img src="${imgurl}" alt="${person.name}" onerror="this.src='assets/placeholder.jpg'">
                <p>${person.name}</p>
            `;
            directorscard.appendChild(card);
            countload++;
        }
        
        await new Promise(resolve => setTimeout(resolve, 50));
    }
}

window.addEventListener('DOMContentLoaded', async () => 
{
    await actorsreturn();
    await directorsreturn();
});

let catteg = document.getElementById('toggle-btn');
let cattegoptn = document.querySelectorAll('.toggle-option');

if (catteg && cattegoptn.length > 0) 
{
    cattegoptn.forEach(option => 
    {
        option.addEventListener('click', () => 
        {
            cattegoptn.forEach(opt => opt.classList.remove('active'));
            option.classList.add('active');
            let type = option.getAttribute('data-type');

            document.querySelectorAll('.char-grid').forEach(grid => 
            {
                grid.classList.remove('active');
            });
            
            if (type === 'actors') 
            {
                actorscard.classList.add('active');
            } 
            else if (type === 'directors') 
            {
                directorscard.classList.add('active');
            }
        });
    });
}