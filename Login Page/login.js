var user = document.getElementById('email')
var password = document.getElementById('password')

function verify(){
    
    if(user.value === ''|| password.value === ''){
        alert('Algum dos campos está imcompleto, por favor o preencha e tente novamente!')
    }else {

        const email = /^[a-zA-Z0-9](?:[a-zA-Z0-9._-]{0,62}[a-zA-Z0-9])?@[a-zA-Z0-9-]+(?:\.[a-zA-Z]{2,})+$/.test(user.value);

        if(email){
                console.log(user.value + ' Email válido!');
        }else {
            console.log(' Email inválido! ');
            alert('Email inválido!')
        }

        const passw = /^(?=.*[A-Z])(?=.*\d).{8,}$/.test(password.value);

        if(passw){
            console.log(passw.value + ' Senha válida!');
            
            if(email && passw ){
            console.log('Tá mec mn, loga aí')
            alert('Tá mec mn, loga aí')

            window.location.href = "../SitePage/site.html";
        }
        } else {
            console.log(' Senha fraca! ');
            alert('Senha fraca! Fortifique-a e tente novamente!')
        }
    }
}