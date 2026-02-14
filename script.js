document.addEventListener('DOMContentLoaded', ()=>{
    const card = document.querySelector('.card');
    const scene = document.querySelector('.scene')
    const no = document.querySelector('#no')
    const yes = document.querySelector('#yes')
    const love = document.querySelector('.love')
    const kupon = document.querySelector('.kupon')
    const kuponBut = document.querySelector('#kupon_but')
    const rolls = document.querySelector('.rolls')

    if(!card){
        console.error('Карта не найдена')
        return;
    }

    card.addEventListener('click', () => {
        card.classList.add('flipped')
        scene.classList.remove('anim')
    });

    no.addEventListener('mouseover', () => {
        no.style.top = `${Math.floor(Math.random() * 251)-100}px`
        no.style.left = `${Math.floor(Math.random() * 251)-100}px`
    })

    yes.addEventListener('click', ()=>{
        love.style.display = 'none'
        kupon.classList.add('anim1')
        kupon.style.display = 'block'
    })

    kuponBut.addEventListener('click', ()=>{
        kupon.style.display = 'none'
        rolls.classList.add('anim1')
        rolls.style.display = 'block'
    })
})