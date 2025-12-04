const sections = [
  {
    title: "Section 1",
    content: "Content for section 1",
  },
  {
    title: "Section 2",
    content: "Content for section 2",
  },
  {
    title: "Section 3",
    content: "Content for section 3",
  },
];

const accordionContainer= document.getElementById('accordion');

sections.forEach((accordion,index)=>{
    const itemContainer=document.createElement('div');
    itemContainer.classList.add('accordion-item');

    const accordionHeader=document.createElement('h1');
    accordionHeader.classList.add('accordion-header');
    accordionHeader.textContent=accordion.title;

    const accordionContent=document.createElement('p');
    accordionContent.innerHTML=`<span>${accordion.content}</span>`
    accordionContent.classList.add('accordion-content');
     accordionContent.style.display='none'

    itemContainer.appendChild(accordionHeader);
    itemContainer.appendChild(accordionContent);
    accordionContainer.appendChild(itemContainer);

    if(index==0){
       itemContainer.classList.add('active');
       accordionContent.style.display='block'
    }

})

accordionContainer.addEventListener('click',(e)=>{
    const target=e.target.closest('.accordion-header')
    if(!target) return;
    const parent=target.parentNode;
    const isActive=parent.classList.contains('active');
    const content=parent.querySelector('.accordion-content');

    document.querySelectorAll('.accordion-item').forEach((accordion)=>{
        accordion.classList.remove('active');
        accordion.querySelector('.accordion-content').style.display='none';
    })

    if(!isActive){
        parent.classList.add('active')
        content.style.display='block'
    }
})
