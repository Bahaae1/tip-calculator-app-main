let tip;
let billV = document.getElementById('bill')
let selectTip = document.querySelectorAll('.select-tip .grid .count-tip')
let numberOfPeople = document.getElementById('number-of-people')
selectTip.forEach(e=>{
    e.addEventListener('click', ()=>{
        selectTip.forEach(el=>{
            el.classList.remove('active')
        })
        e.classList.add('active')
        let text = e.innerText
        tip = text.split('').splice(0,2).join("") / 100
    })
    
})
function result(){
    let hidn = document.getElementById('hidn')
    let selectTip = document.querySelector('.select-tip')
    let numberPeople = document.querySelector('.number-of-people')
    let custom = document.getElementById('custom')
    let tipNum = document.getElementById('tip')
    let totalNum = document.getElementById('total')
    let tip1 = tip * +billV.value
    let tipTotal = tip1 + +billV.value

    if(billV.value === '' || numberOfPeople.value === '' || numberOfPeople.value === '0' || billV.value === '0' || custom.value === '0' ){
        hidn.style.display = 'block'
        selectTip.style.marginTop = '15px'
        numberPeople.style.marginTop = '15px'
    }else{
        if(custom.value !== ""){
            let customPr = +custom.value / 100
            let tipC = customPr * +billV.value
            let tipTotalC = tipC + +billV.value
            tipNum.innerHTML =`$${( tipC / numberOfPeople.value).toFixed(2)}` 
            totalNum.innerHTML = `$${(tipTotalC / +numberOfPeople.value).toFixed(2)}`
            hidn.style.display = 'none'
            selectTip.style.marginTop = '20px'
            numberPeople.style.marginTop = '20px'
        }else{
            tipNum.innerHTML =`$${( tip1 / numberOfPeople.value).toFixed(2)}` 
            totalNum.innerHTML = `$${(tipTotal / +numberOfPeople.value).toFixed(2)}`
            hidn.style.display = 'none'
            selectTip.style.marginTop = '20px'
            numberPeople.style.marginTop = '20px'
        }

    }
    
    
    
}
