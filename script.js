// petals
setInterval(()=>{
 let p=document.createElement('div');
 p.className='petal';
 p.style.left=Math.random()*100+'vw';
 p.style.animationDuration=(3+Math.random()*5)+'s';
 document.body.appendChild(p);
 setTimeout(()=>p.remove(),8000);
},300);

// navigation
function openLetter(){
 document.getElementById('letter').classList.remove('hidden');
}

function goLibrary(){
 window.location='library.html';
}

function openBook(id){
 window.location='book.html?b='+id;
}

// book data
const books={
1:{t:"Love & Roses",img:"images/rose1.jpg",pdf:"pdfs/book1.pdf",m:"This one felt like you 💖"},
2:{t:"Midnight Thoughts",img:"images/rose2.jpg",pdf:"pdfs/book2.pdf",m:"A soft escape 🌹"},
3:{t:"Dream Pages",img:"images/rose3.jpg",pdf:"pdfs/book3.pdf",m:"For your quiet moments ✨"},
4:{t:"Hidden Words",img:"images/rose4.jpg",pdf:"pdfs/book4.pdf",m:"You’ll like this one… trust me"},
5:{t:"Final Chapter",img:"images/rose5.jpg",pdf:"pdfs/book5.pdf",m:"Saved this one for you"}
};

const params=new URLSearchParams(location.search);
const b=params.get('b');

if(b && books[b]){
 document.getElementById('title').innerText=books[b].t;
 document.getElementById('bouquet').src=books[b].img;
 document.getElementById('message').innerText=books[b].m;
 document.getElementById('pdf').href=books[b].pdf;
}
