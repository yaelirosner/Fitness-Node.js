import axios from 'axios';

let allClientsData = [];
let filteredClients = [];

document.addEventListener('DOMContentLoaded', async () => {
  const tableBody = document.getElementById('clients-table-body');
  const searchInput = document.getElementById('search-input');
  const ageFilter = document.getElementById('age-filter');
  const sortBy = document.getElementById('sort-by');

  tableBody.innerHTML = '<tr><td colspan="8">טוען נתונים...</td></tr>';

  try {
    const response = await axios.get('http://localhost:3000/user');
    let rawData = Array.isArray(response.data) ? response.data : [response.data];

    // עיבוד והכנת הנתונים מהשרת
    allClientsData = rawData.map(client => processClientData(client));

    applyFiltersAndSort();

    searchInput.addEventListener('input', applyFiltersAndSort);
    ageFilter.addEventListener('change', applyFiltersAndSort);
    sortBy.addEventListener('change', applyFiltersAndSort);
  } catch (err) {
    console.error('שגיאה בטעינת הנתונים:', err);
    tableBody.innerHTML = '<tr><td colspan="8">שגיאה בטעינת הנתונים. ודא שהשרת פועל ומחזיר נתונים תקינים.</td></tr>';
  }
});

function processClientData(client) {
  // פונקציה שמבטיחה שלכל לקוח יש את השדות הנדרשים ומתרגמת את קטגוריית הגיל
  const cat_age_hebrew = mapCatAge(client.cat_age);
  return {
    ...client,
    cat_age: cat_age_hebrew,
    weight: client.weight || 0,
    height: client.height || 0,
    adress: client.adress || { city: '', street: '' }
  };
}

// פונקציית המיפוי שסיפקת, עם שינוי קל להתאמת קטגוריות
function mapCatAge(label) {
  switch (label) {
    case "צעיר":
    case "younger":
      return "צעיר";
    case "מבוגר":
    case "adult":
      return "מבוגר";
    case "גיל הזהב":
    case "oldest":
      return "גיל הזהב";
    default:
      return "מבוגר"; // ערך ברירת מחדל

  }
}

function applyFiltersAndSort() {
  const searchTerm = document.getElementById('search-input').value.toLowerCase();
  const ageCategory = document.getElementById('age-filter').value;
  const sortOption = document.getElementById('sort-by').value;

  // שלב 1: סינון
  filteredClients = allClientsData.filter((client) => {
    const matchesSearch =
      client.name && client.name.toLowerCase().includes(searchTerm);
    const matchesAge = ageCategory === '' || client.cat_age === ageCategory;
    return matchesSearch && matchesAge;
  });

  // שלב 2: מיון
  if (sortOption) {
    const [field, direction] = sortOption.split('-');
    filteredClients.sort((a, b) => {
      const aVal = a[field] || 0;
      const bVal = b[field] || 0;

      if (direction === 'asc') {
        return aVal - bVal;
      } else {
        return bVal - aVal;
      }
    });
  }

  // שלב 3: הצגה
  displayClients(filteredClients);
}

function displayClients(clients) {
  const tableBody = document.getElementById('clients-table-body');
  tableBody.innerHTML = '';

  if (!clients.length) {
    tableBody.innerHTML = '<tr><td colspan="8">לא נמצאו לקוחות</td></tr>';
    return;
  }

  clients.forEach((client) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${client.name || '---'}</td>
      <td>${client.mail || '---'}</td>
      <td>${client.adress?.city || '---'}</td>
      <td>${client.adress?.street || '---'}</td>
      <td>${client.cat_age || '---'}</td>
      <td>${client.weight || '---'}</td>
      <td>${client.height || '---'}</td>
      <td>${client.points || 0}</td>
    `;
    tableBody.appendChild(row);
  });
}