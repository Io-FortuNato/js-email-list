// Collegamento url 
const emailList = document.getElementById('email-list');
const button = document.getElementById('generate-btn');
const endpoint = 'https://flynn.boolean.careers/exercises/api/random/mail';

function generateEmails() {
      // Svuoto la lista prima di rigenerare
      emailList.innerHTML = '';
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
    }
    // evento click sul bottone

    button.addEventListener('click', generateEmails);