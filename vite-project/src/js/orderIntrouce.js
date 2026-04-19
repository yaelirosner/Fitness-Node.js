import axios from 'axios';

document.addEventListener('DOMContentLoaded', async () => {
  const tableBody = document.getElementById('orders-table-body');

  if (tableBody) {
    tableBody.innerHTML = '<tr><td colspan="3">טוען נתוני הזמנות...</td></tr>';
  }

  try {
    const response = await axios.get('http://localhost:3000/order/getorders');
    const orders = response.data;

    console.log("Orders from server:", orders);

    const ordersArray = Array.isArray(orders) ? orders : [orders];

    if (tableBody && ordersArray.length > 0) {
      tableBody.innerHTML = ''; // מנקה את הודעת הטעינה

      ordersArray.forEach(order => {
        // חישוב מחיר כולל לפי המוצרים אם price לא קיים/ריק
        let totalPrice = order.price || 0;
        if (!totalPrice && order.products?.length > 0) {
          totalPrice = order.products.reduce(
            (sum, p) => sum + (p.price || 0) * (p.amount || 1),
            0
          );
        }

        // רשימת מוצרים עם שם, כמות ומחיר
        const productsList = order.products?.length > 0
          ? `<ul>
              ${order.products.map(product => `
                <li>
                  ${product.nameproduct} - כמות: ${product.amount},
                  מחיר יחידה: ₪${product.price || 0},
                  סה"כ: ₪${(product.amount || 0) * (product.price || 0)}
                </li>`).join('')}
            </ul>`
          : 'אין מוצרים';

        // תאריך ההזמנה
        const orderDate = new Date(order.date).toLocaleDateString('he-IL', {
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        });

        const row = document.createElement('tr');
        row.innerHTML = `
          <td>${orderDate || '---'}</td>
          <td>₪${totalPrice.toFixed(2)}</td>
          <td>${productsList}</td>
        `;

        tableBody.appendChild(row);
      });
    } else if (tableBody) {
      tableBody.innerHTML = '<tr><td colspan="3">אין הזמנות להצגה.</td></tr>';
    }

  } catch (error) {
    console.error('שגיאה בטעינת נתוני הזמנות:', error.message);
    if (tableBody) {
      tableBody.innerHTML = '<tr><td colspan="3">שגיאה בטעינת הנתונים. אנא נסה שוב מאוחר יותר.</td></tr>';
    }
  }
});