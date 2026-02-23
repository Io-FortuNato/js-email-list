// Collegamento url 
const emailList = document.getElementById('email-list');
const endpoint = 'https://flynn.boolean.careers/exercises/api/random/mail';

// ciclo per creare 10 email

for (let i = 0; i < 10; i++) {
      fetch(endpoint)
        .then(response => response.json())
        .then(data => {
          const li = document.createElement('li');
          li.textContent = data.response;
          emailList.appendChild(li);
        });
    }