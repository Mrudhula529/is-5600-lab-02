// ============ FUNCTIONS (defined outside DOMContentLoaded) ============

// Populates the form with user data
function populateForm(data) {
  const { user, id } = data;
  document.querySelector('#userID').value = id;
  document.querySelector('#firstname').value = user.firstname;
  document.querySelector('#lastname').value = user.lastname;
  document.querySelector('#address').value = user.address;
  document.querySelector('#city').value = user.city;
  document.querySelector('#email').value = user.email;
}

// Renders the portfolio for the selected user
function renderPortfolio(user, stocks) {
  const { portfolio } = user;
  const portfolioDetails = document.querySelector('.portfolio-list');
  portfolioDetails.innerHTML = ''; // clear previous list

  portfolio.map(({ symbol, owned }) => {
    const symbolEl = document.createElement('p');
    const sharesEl = document.createElement('p');
    const actionEl = document.createElement('button');

    symbolEl.innerText = symbol;
    sharesEl.innerText = owned;
    actionEl.innerText = 'View';
    actionEl.setAttribute('id', symbol);

    portfolioDetails.appendChild(symbolEl);
    portfolioDetails.appendChild(sharesEl);
    portfolioDetails.appendChild(actionEl);
  });

  // Add event listener to handle "View" button clicks
  portfolioDetails.addEventListener('click', (event) => {
    if (event.target.tagName === 'BUTTON') {
      viewStock(event.target.id, stocks);
    }
  });
}

// Handles clicks on user list
function handleUserListClick(event, users, stocks) {
  const userId = event.target.id;
  const user = users.find(u => u.id == userId);
  if (!user) return;

  populateForm(user);
  renderPortfolio(user, stocks);
}

// Generates the list of users in the sidebar
function generateUserList(users, stocks) {
  const userList = document.querySelector('.user-list');
  userList.innerHTML = ''; // clear list before rendering

  users.map(({ user, id }) => {
    const listItem = document.createElement('li');
    listItem.innerText = `${user.lastname}, ${user.firstname}`;
    listItem.setAttribute('id', id);
    userList.appendChild(listItem);
  });

  // Add event listener for user clicks
  userList.addEventListener('click', (event) => handleUserListClick(event, users, stocks));
}

// Displays stock info when a stock is selected
function viewStock(symbol, stocks) {
  const stock = stocks.find(s => s.symbol === symbol);
  if (!stock) return;

  document.querySelector('#stockName').textContent = stock.name;
  document.querySelector('#stockSector').textContent = stock.sector;
  document.querySelector('#stockIndustry').textContent = stock.subIndustry;
  document.querySelector('#stockAddress').textContent = stock.address;

  // Show company logo (make sure logos folder exists)
  document.querySelector('#logo').src = `logos/${symbol}.svg`;
}



// ============ MAIN CODE (inside DOMContentLoaded) ============

document.addEventListener('DOMContentLoaded', () => {
  // Parse the JSON data available from included JS files
  const userData = JSON.parse(userContent);
  const stocksData = JSON.parse(stockContent);

  // Generate user list
  generateUserList(userData, stocksData);

  // Access form buttons
  const saveButton = document.querySelector('#saveButton');
  const deleteButton = document.querySelector('#deleteButton');

  // SAVE USER EVENT
  saveButton.addEventListener('click', (e) => {
    e.preventDefault();

    const id = document.querySelector('#userID').value;

    for (let i = 0; i < userData.length; i++) {
      if (userData[i].id == id) {
        userData[i].user.firstname = document.querySelector('#firstname').value;
        userData[i].user.lastname = document.querySelector('#lastname').value;
        userData[i].user.address = document.querySelector('#address').value;
        userData[i].user.city = document.querySelector('#city').value;
        userData[i].user.email = document.querySelector('#email').value;
      }
    }

    generateUserList(userData, stocksData);
  });

  // DELETE USER EVENT
  deleteButton.addEventListener('click', (e) => {
    e.preventDefault();

    const userId = document.querySelector('#userID').value;
    const index = userData.findIndex(u => u.id == userId);

    if (index !== -1) {
      userData.splice(index, 1);
      generateUserList(userData, stocksData);
    }
  });
});


