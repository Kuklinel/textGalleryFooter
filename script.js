let count = 0;/*сколько раз нажали на кнопку */
function mouse(){
  let number = document.getElementById('number');
  
  count=count+1;/*увеличиваем на 1*/
  number.innerHTML = count;
      
}