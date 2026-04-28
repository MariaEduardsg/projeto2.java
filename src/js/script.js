//LIMPEZA E VALIDAÇÃO

const email="     email@email.com     ";
//trim- remove os espaços do inicio ao fim
const emailLimpo= email.trim();
console.log(emailLimpo)

//validação
if(emailLimpo.includes('@')){
    console.log('email válido')
}else{
    console.log('Email inválido')
}
//transformação de textos

const tituloArtigo='Como aprender JAVA';
//metodo upper(maiusculo) e low(miusculo)
const texto1 = tituloArtigo.toLowerCase();
console.log(texto1)
//split transforma o texto em array
const texto2 = tituloArtigo.split('  ');
console.log(texto2)

//join-junta tudo em uma unica string
const texto3 = texto2.join(' ');
console.log(texto3)

// metodo tofixed
const precoProduro= 199.99;
const desconto = 0.15//15%
const precofinal =precoProduro*(1-desconto);
console. log(precofinal);
//-templat strings-concatenação 
console.log(`R$ ${precofinal.toFixed(2)}`);

//dom (document object model)
const titulo=document.getElementById('titulo') 

titulo.innerText= 'O dom mudou o texto';
titulo.style.color='blue';