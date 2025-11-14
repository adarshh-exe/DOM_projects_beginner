let h2 = document.querySelector('h2');
let bt1 = document.querySelector('#bt1');
let bt2 = document.querySelector('#bt2');

let count = 0;

bt1.addEventListener('click', function () {
    count++
    h2.innerHTML = count;
    h2.style.color = 'cornflowerblue'
})

bt2.addEventListener('click', function () {
    if (count > 0) {
        count--
        h2.innerHTML = count;
        h2.style.color = 'rgb(237, 100, 100)'
    }
})