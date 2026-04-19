
import axios from 'axios' 

const getFromServer = async () => {
  try {
      const url = `http://localhost:3000/user`;
   
      const {status ,data }=await axios.get(url);
      const container = document.querySelector('#user'); 
      const newArr = data.map(item => {
          const div = document.createElement('div');
          const h = document.createElement('h2');
          const h2 =document.createElement('h3')
          const h3 =document.createElement('h3')
          const h4=document.createElement('h3')
          const h5 =document.createElement('h3')
          const h6 =document.createElement('h3')
          const h7 =document.createElement('h3')
          const h8 =document.createElement('h3')
          h.innerText = item.name; // Make sure 'name' is a property of the items in arr
          h2.innerText = item.mail
          h3.innerText = item.role
        //   h4.innerText = item.adress.city
        //   h7.innerText = item.adress.street
          h8.innerText = item.cat_age
          h5.innerText = item.weight
          h6.innerText = item.height
          div.append(h);
          div.append(h2);
          div.append(h3);
        //   div.append(h4);
        //   div.append(h7);
          div.append(h8);
          div.append(h5);
          div.append(h6);
          return div;
      });
      console.log(newArr);
      container.append(...newArr); // Spread array to append elements
  } catch (error) {
      alert(error.message);
  }
};
      getFromServer();

setupCounter(document.querySelector('#counter'));
