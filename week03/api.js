const list = document.getElementById('list');


function info() { 
  try {
    const response = fetch('https://jsonplaceholder.typicode.com/users')
      .then(response => response.json())
    if (!response) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    return response
  } catch (error) {
    console.error(`There was an error: ${error}`)
  }
  // .then(json => console.log(json)) WHEN YOU TRY TO RETURN IT WITH THIS LINE, IT MAKES THE FUNCTION RETURN UNDEFINED
  
}

async function mapInfo() {
  const mappedInfo = await info();
  mappedInfo.forEach(user => {
    const li = `
    <li><strong>Name:</strong> ${user.name} <strong>Email:</strong> ${user.email}</li>
    <p><p/>`;
    li.textContent = ``;
    list.insertAdjacentHTML('beforeend',li);
    // console.log(`Name: ${user.name} Email: ${user.email}`)
  }); // This will throw an error because it is awaiting on data. You have to make this asynchronous
}  

console.log(mapInfo());