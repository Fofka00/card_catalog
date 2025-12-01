const courses = [
  { category: 'Marketing',image: 'images/c63086c15719088561c8ec14b31455901e6aced2.jpg', title: 'The Ultimate Google Ads Training <br> Course', author: 'Jerome Bell', price: 100 },
  { category: 'Management',image: 'images/4dc0c01cdada93a61e7f51ac6388e22a998e52c3.jpg', title: 'Product Management Fundamentals', author: 'Marvin McKinney', price: 480 },
  { category: 'HR & Recruiting',image: 'images/1c5469059ec3475582a6f6129b6ad3aed940c4d0.jpg', title: 'HR Management and Analytics', author: 'Leslie Alexander Li', price: 200 },
  { category: 'Marketing',image: 'images/e6c7967bad5827ead11861fa456bdb395058c281.jpg', title: 'Brand Management & PR <br> Communications', author: 'Kristin Watson', price: 530 },
  { category: 'Design',image: 'images/1adcaf7957590e8cdfee47506b5afbb5f1d3d251.jpg', title: 'Graphic Design Basic', author: 'Guy Hawkins', price: 500 },
  { category: 'Management',image: 'images/1959b06e7f5d4163ea9599946af07d3d52f61d21.jpg', title: 'Business Development Management', author: 'Dianne Russell', price: 400 },
  { category: 'Development',image: 'images/26b7504f2f3ca140714e87c67d19cee808f942e3.jpg', title: 'Highload Software Architecture', author: 'Brooklyn Simmons', price: 600 },
  { category: 'HR & Recruiting',image: 'images/56e453da1f9df64680ce9ae8deb70c4fd6494a76.jpg', title: 'Human Resources – Selection and Recruitment', author: 'Kathryn Murphy', price: 150 },
  { category: 'Design',image: 'images/39a7972cf1e363e8eb007225e0b26ec15b87aa9b.jpg', title: 'User Experience. Human-centered <br> Design', author: 'Cody Fisher', price: 240 },
];


const categoryCounts = courses.reduce((acc, course) => {
  acc[course.category] = (acc[course.category] || 0) + 1;
  return acc;
}, {});

const categories = Object.keys(categoryCounts);

const searchInput = document.querySelector('.catalog__search');
const categoriesContainer = document.querySelector('.catalog__categories');
const cardsContainer = document.querySelector('.catalog__cards');

let activeCategory = null;

function renderCards(filteredCourses) {
  cardsContainer.innerHTML = '';
  filteredCourses.forEach(course => {
    const card = document.createElement('div');
    card.className = 'card';

    card.innerHTML = `
        <img src="${course.image}" alt="${course.title}" class="card__image" />
        <div class="card__content">
            <p class="card__category ${getCategoryClass(course.category)}">${course.category}</p>
            <p class="card__title">${course.title}</p>
            <div class="card__row">
                <p class="card__price">$${course.price}</p>
                <p class="card__author"> | ${course.author}</p>
            </div>
        </div>
    `;
    cardsContainer.appendChild(card);
  });
}

function renderCategories() {
  categoriesContainer.innerHTML = '';

  const allBtn = document.createElement('button');
  allBtn.className = 'category-btn active';
  allBtn.innerHTML = `All <span class="category-count">${courses.length}</span>`;
  allBtn.onclick = () => {
    activeCategory = null;
    setActiveCategoryBtn(allBtn);
    filterCourses();
  };
  categoriesContainer.appendChild(allBtn);

  categories.forEach(cat => {
    const btn = document.createElement('button');
    btn.className = 'category-btn';
    btn.innerHTML = `${cat} <span class="category-count">${categoryCounts[cat]}</span>`;
    btn.onclick = () => {
      activeCategory = cat;
      setActiveCategoryBtn(btn);
      filterCourses();
    };
    categoriesContainer.appendChild(btn);
  });
}

function setActiveCategoryBtn(activeBtn) {
  document.querySelectorAll('.category-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  activeBtn.classList.add('active');
}

function filterCourses() {
  let filtered = courses;

  if (activeCategory) {
    filtered = filtered.filter(c => c.category === activeCategory);
  }

  const searchTerm = searchInput.value.toLowerCase();
  if (searchTerm) {
    filtered = filtered.filter(c => c.title.toLowerCase().includes(searchTerm));
  }

  renderCards(filtered);
}

function getCategoryClass(category) {
  switch (category) {
    case 'Marketing': return 'card__category--marketing';
    case 'Management': return 'card__category--management';
    case 'HR & Recruiting': return 'card__category--hr';
    case 'Design': return 'card__category--design';
    case 'Development': return 'card__category--development';
    default: return '';
  }
}

searchInput.addEventListener('input', () => {
  filterCourses();
});

renderCategories();
renderCards(courses);