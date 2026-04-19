import axios from 'axios';

document.addEventListener('DOMContentLoaded', async () => {
  const tableBody = document.getElementById('tasks-table-body');

  if (tableBody) {
    tableBody.innerHTML = '<tr><td colspan="5">טוען נתוני משימות...</td></tr>';
  }

  const fetchTasks = async () => {
    try {
      const response = await axios.get('http://localhost:3000/task/getTask');
      const tasks = response.data;
      console.log("tasks from server:", tasks);

      const tasksArray = Array.isArray(tasks) ? tasks : [tasks];

      if (tableBody && tasksArray.length > 0) {
        tableBody.innerHTML = '';

        tasksArray.forEach(task => {
          const row = document.createElement('tr');
          const pictureCellContent = task.picture
            ? `<img src="http://localhost:3000${task.picture}" alt="תמונת משימה" />`
            : '---';

          row.innerHTML = `
            <td>${pictureCellContent}</td>
            <td>${task.desc}</td>
            <td>${task.points}</td>
            <td>${task.ageCategory}</td>
            <td class="actions-cell">
              <button class="delete-btn" data-id="${task._id}">✕</button>
            </td>
          `;

          tableBody.appendChild(row);
        });

        // כפתורי מחיקה
        document.querySelectorAll('.delete-btn').forEach(button => {
          button.addEventListener('click', async (event) => {
            const taskId = event.target.dataset.id;
            if (confirm('האם אתה בטוח שברצונך למחוק משימה זו?')) {
              try {
                await axios.delete(`http://localhost:3000/task/${taskId}`);
                fetchTasks();
              } catch (error) {
                console.error('שגיאה במחיקת המשימה:', error.message);
                alert('אירעה שגיאה במחיקת המשימה.');
              }
            }
          });
        });

      } else if (tableBody) {
        tableBody.innerHTML = '<tr><td colspan="5">אין משימות להצגה.</td></tr>';
      }

    } catch (error) {
      console.error('שגיאה בטעינת נתוני משימות:', error.message);
      if (tableBody) {
        tableBody.innerHTML = '<tr><td colspan="5">שגיאה בטעינת הנתונים.</td></tr>';
      }
    }
  };

  // חיפוש
  const searchInput = document.getElementById("searchInput");
  searchInput.addEventListener("input", function () {
    const filter = searchInput.value.toLowerCase();
    const rows = tableBody.getElementsByTagName("tr");

    for (let i = 0; i < rows.length; i++) {
      const cells = rows[i].getElementsByTagName("td");
      let match = false;
      for (let j = 0; j < cells.length - 1; j++) {
        if (cells[j].innerText.toLowerCase().includes(filter)) {
          match = true;
          break;
        }
      }
      rows[i].style.display = match ? "" : "none";
    }
  });

  // טעינת משימות
  fetchTasks();
});
