// Переменная-сохранять информацию

/*

alert('привет');

let name = prompt('как вас зовут?')
alert ('привет,  ' +    name); 



let a= 0 ;

if (a == 1) 
{
    alert('ura');
}
else
{
    alert('nooo')
}

let password = prompt('Введите пароль');
if (password == '1234')
{

}
else
{
    location.reload();
}
document.querySelector('.test') .innertext = 'Я поменялся' ; 
let name =prompt('как вас зовут?')
 
document.querySelector('.test').innerText= 'добро пожаловать' + name; */


let fladBuy =false;
const btnBuy = document.querySelector('.product__btn'); 
const sell =document.querySelector('.product__price')


function buyProduct()
{
    if (fladBuy == false)
    {
        btnBuy.innerText = 'в корзину';
        btnBuy.classList.add('product__btn__active');
    fladBuy = true;
}
else{
    btnBuy.innerText = 'купить';
    btnBuy.classList.remove('product__btn__active');
    fladBuy = false;
}
}

function getSell()
{
     sell.style.color= 'red';
     sell.innerText='100000 рублей'
}
    



