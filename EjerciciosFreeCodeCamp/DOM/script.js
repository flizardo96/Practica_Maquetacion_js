//#region 
//DOM Manipulation 






//GetElementById() --> use this method to select an element with unique id

const mainHeading = document.getElementById('main-heading')


//GetElementsByClassName()






//GetElementsByTagName()




//querySelector()



//querySelectorAll()
 const listItems = document.querySelectorAll('.list-items')

//endRegion

//#region 
//---------------------------Style with the DOM ----------------------------

mainHeading.style.color='red'

for(i = 0 ; i < listItems.length; i++)

   listItems[i].style.fontSize='2rem';



//endRegion


//---------------------------Create Elements ----------------------------
//#region 

const ul  = document.querySelector('ul');
const li = document.createElement('li');



// ---------Adding Elements
ul.append(li)

//----------------Modifying Text  ------recomended innerText over innerHTML for security reasons
const firstListItem = document.querySelector('.list-items');

firstListItem.innerText='Boku no Hero Academia';
// console.log(firstListItem.textContent);
// console.log(firstListItem.innerHTML);

//---------------Modifying attributes & classess

li.setAttribute('id','main-heading')
li.removeAttribute('id');
// antoher whay to access attributes
const title = document.querySelector('#main-heading');
console.log(title.getAttribute('id'))

//Removing Element
li.classList.remove('list-items')
//endRegion 