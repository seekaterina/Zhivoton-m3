
const data_start = [
    //Созвездие Рысь
    [
        ['2%', '91.4%'],
        ['7.6%', '70.7%'],
        ['23.2%','67.8%'],
        ['31.1%', '49.6%'],
        ['56.1%', '52.5%'],
        ['82%', '31.5%'],
        ['90%','5%']
    ],
    //Созвездие Медведица
    [
        ['0%', '7.2%'],
        ['16.6%', '15.6%'],
        ['24.5%', '28.4%'],
        ['43.6%', '38%'],
        ['51.6%','68.2%'],
        ['84.1%','77.7%'],
        ['92.1%','50%']
    ],
    //Созвездие Корона
    [
        ['20.2%', '13%'],
        ['16.8%', '43.5%'],
        ['30.2%', '70.7%'],
        ['60%', '66.5%'],
        ['70.1%', '40%'],
        ['72.2%', '25%'],
        ['58.3%','5%']
    ]
]

const point_stars = document.querySelectorAll('.point-star');
const stars_choice = Math.floor(Math.random() * (data_start.length - 1 + 1)) + 1;

point_stars.forEach((star, index) => {
    star.style.left = data_start[stars_choice - 1][index][0];
    star.style.top = data_start[stars_choice - 1][index][1];

    star.addEventListener('click', (event) => {
        if (star.classList.contains('active')) {
            star.classList.remove('active');
            star.classList.add('complete');

            if (point_stars.length >= index + 2) {
                point_stars[index + 1].classList.add('active');
            }

            if (point_stars.length == index + 1) {
                let sign = document.querySelector('#point-star-sign')
                if(stars_choice == 1){
                    sign.innerText = 'Рысь'
                }
                if(stars_choice == 2){
                    sign.innerText = 'Медведица'
                }
                if(stars_choice == 3){
                    sign.innerText = 'Южная Корона'
                }
            }
        }
    })
})

/*let windowWidth = window.innerWidth

const star_canvas = document.querySelector('#points-wrap')
const star_ctx = star_canvas.getContext('2d')

const star_1 = new Image();
star_1.src = 'images/next-point-star.svg'
const star_2 = new Image();
star_2.src = 'images/point-star.svg'
const star_3 = new Image();
star_3.src = 'images/point-star.svg'
const star_4 = new Image();
star_4.src = 'images/point-star.svg'
const star_5 = new Image();
star_5.src = 'images/point-star.svg'
const star_6 = new Image();
star_6.src = 'images/point-star.svg'
const star_7 = new Image();
star_7.src = 'images/point-star.svg'

const stars_choice = Math.floor(Math.random() * (3 - 1 + 1)) + 1;

if(windowWidth > 768){
    if(stars_choice == 1){
        star_1.onload = () => {
            star_ctx.drawImage(star_1, 21, 808, 76, 76)
        }
        star_2.onload = () => {
            star_ctx.drawImage(star_2, 81, 625, 76, 76)
        }
        star_3.onload = () => {
            star_ctx.drawImage(star_3, 249, 599, 76, 76)
        }
        star_4.onload = () => {
            star_ctx.drawImage(star_4, 334, 438, 76, 76)
        }
        star_5.onload = () => {
            star_ctx.drawImage(star_5, 603, 464, 76, 76)
        }
        star_6.onload = () => {
            star_ctx.drawImage(star_6, 881, 278, 76, 76)
        }
        star_7.onload = () => {
            star_ctx.drawImage(star_7, 967, 44, 76, 76)
        }
    }
    if(stars_choice == 2){
        star_1.onload = () => {
            star_ctx.drawImage(star_1, 0, 64, 76, 76)
        }
        star_2.onload = () => {
            star_ctx.drawImage(star_2, 178, 138, 76, 76)
        }
        star_3.onload = () => {
            star_ctx.drawImage(star_3, 263, 251, 76, 76)
        }
        star_4.onload = () => {
            star_ctx.drawImage(star_4, 469, 336, 76, 76)
        }
        star_5.onload = () => {
            star_ctx.drawImage(star_5, 555, 603, 76, 76)
        }
        star_6.onload = () => {
            star_ctx.drawImage(star_6, 904, 687, 76, 76)
        }
        star_7.onload = () => {
            star_ctx.drawImage(star_7, 990, 442, 76, 76)
        }
    }
    if(stars_choice == 3){
        star_1.onload = () => {
            star_ctx.drawImage(star_1, 217, 115, 76, 76)
        }
        star_2.onload = () => {
            star_ctx.drawImage(star_2, 180, 385, 76, 76)
        }
        star_3.onload = () => {
            star_ctx.drawImage(star_3, 325, 625, 76, 76)
        }
        star_4.onload = () => {
            star_ctx.drawImage(star_4, 645, 588, 76, 76)
        }
        star_5.onload = () => {
            star_ctx.drawImage(star_5, 754, 354, 76, 76)
        }
        star_6.onload = () => {
            star_ctx.drawImage(star_6, 776, 221, 76, 76)
        }
        star_7.onload = () => {
            star_ctx.drawImage(star_7, 627, 44, 76, 76)
        }
    }
}

if(windowWidth <= 768){
    if(stars_choice == 1){
        star_1.onload = () => {
            star_ctx.drawImage(star_1, 207, 812, 55, 55)
        }
        star_2.onload = () => {
            star_ctx.drawImage(star_2, 230, 703, 55, 55)
        }
        star_3.onload = () => {
            star_ctx.drawImage(star_3, 354, 650, 55, 55)
        }
        star_4.onload = () => {
            star_ctx.drawImage(star_4, 388, 507, 55, 55)
        }
        star_5.onload = () => {
            star_ctx.drawImage(star_5, 603, 473, 55, 55)
        }
        star_6.onload = () => {
            star_ctx.drawImage(star_6, 782, 273, 55, 55)
        }
        star_7.onload = () => {
            star_ctx.drawImage(star_7, 782, 5, 55, 55)
        }
    }
    if(stars_choice == 2){
        star_1.onload = () => {
            star_ctx.drawImage(star_1, 177, 0, 55, 55)
        }
        star_2.onload = () => {
            star_ctx.drawImage(star_2, 287, 118, 55, 55)
        }
        star_3.onload = () => {
            star_ctx.drawImage(star_3, 313, 232, 55, 55)
        }
        star_4.onload = () => {
            star_ctx.drawImage(star_4, 440, 367, 55, 55)
        }
        star_5.onload = () => {
            star_ctx.drawImage(star_5, 411, 600, 55, 55)
        }
        star_6.onload = () => {
            star_ctx.drawImage(star_6, 647, 783, 55, 55)
        }
        star_7.onload = () => {
            star_ctx.drawImage(star_7, 796, 627, 55, 55)
        }
    }
    if(stars_choice == 3){
        star_1.onload = () => {
            star_ctx.drawImage(star_1, 152, 420, 55, 55)
        }
        star_2.onload = () => {
            star_ctx.drawImage(star_2, 294, 673, 55, 55)
        }
        star_3.onload = () => {
            star_ctx.drawImage(star_3, 474, 718, 55, 55)
        }
        star_4.onload = () => {
            star_ctx.drawImage(star_4, 711, 588, 55, 55)
        }
        star_5.onload = () => {
            star_ctx.drawImage(star_5, 830, 332, 55, 55)
        }
        star_6.onload = () => {
            star_ctx.drawImage(star_6, 793, 170, 55, 55)
        }
        star_7.onload = () => {
            star_ctx.drawImage(star_7, 544, 65, 55, 55)
        }
    }
}

if(windowWidth <= 475){
    if(stars_choice == 1){
        star_1.onload = () => {
            star_ctx.drawImage(star_1, 316, 806, 40, 40)
        }
        star_2.onload = () => {
            star_ctx.drawImage(star_2, 311, 710, 40, 40)
        }
        star_3.onload = () => {
            star_ctx.drawImage(star_3, 405, 640, 40, 40)
        }
        star_4.onload = () => {
            star_ctx.drawImage(star_4, 404, 514, 40, 40)
        }
        star_5.onload = () => {
            star_ctx.drawImage(star_5, 577, 441, 40, 40)
        }
        star_6.onload = () => {
            star_ctx.drawImage(star_6, 686, 237, 40, 40)
        }
        star_7.onload = () => {
            star_ctx.drawImage(star_7, 630, 39, 40, 40)
        }
    }
    if(stars_choice == 2){
        star_1.onload = () => {
            star_ctx.drawImage(star_1, 302, 32, 40, 40)
        }
        star_2.onload = () => {
            star_ctx.drawImage(star_2, 370, 130, 40, 40)
        }
        star_3.onload = () => {
            star_ctx.drawImage(star_3, 369, 230, 40, 40)
        }
        star_4.onload = () => {
            star_ctx.drawImage(star_4, 448, 366, 40, 40)
        }
        star_5.onload = () => {
            star_ctx.drawImage(star_5, 380, 553, 40, 40)
        }
        star_6.onload = () => {
            star_ctx.drawImage(star_6, 540, 752, 40, 40)
        }
        star_7.onload = () => {
            star_ctx.drawImage(star_7, 694, 651, 40, 40)
        }
    }
    if(stars_choice == 3){
        star_1.onload = () => {
            star_ctx.drawImage(star_1, 300, 515, 40, 40)
        }
        star_2.onload = () => {
            star_ctx.drawImage(star_2, 445, 642, 40, 40)
        }
        star_3.onload = () => {
            star_ctx.drawImage(star_3, 570, 628, 40, 40)
        }
        star_4.onload = () => {
            star_ctx.drawImage(star_4, 689, 489, 40, 40)
        }
        star_5.onload = () => {
            star_ctx.drawImage(star_5, 703, 300, 40, 40)
        }
        star_6.onload = () => {
            star_ctx.drawImage(star_6, 640, 205, 40, 40)
        }
        star_7.onload = () => {
            star_ctx.drawImage(star_7, 459, 199, 40, 40)
        }
    }
}*/

const data_stars = [
    ['2%', '30px'],
    ['4%', '300px'],
    ['10%','-50px'],
    ['31.1%', '-250px'],
    ['70%', '-250px'],
    ['85%', '-400px'],
    ['90%','-150px'],
    ['92%','-400px']
]

const stars = document.querySelectorAll('.star');

stars.forEach((star, i) => {
    star.style.left = data_stars[i][0];
    star.style.top = data_stars[i][1];
})

let meteorites = document.querySelectorAll('.meteorit');
meteorites.forEach(function(mirror, i){
    mirror.addEventListener('click', function(){
        let choice_mirror = document.querySelector('#mirror-' + i)
        rotate(choice_mirror, i)
        draw_ray(choice_mirror, i)
    })
})

let meteors = document.querySelectorAll('.meteor');
meteors.forEach(function(meteor, i){
    meteor.addEventListener('click', function(){
        let choice_meteor = document.querySelector('.meteorit-' + i)
        rotate(choice_meteor, i)
    })
})

let current_meteorite = -1;
let deg = 0;
function rotate(choice, i){
    if(current_meteorite != i){
        let rotate_text = choice.style.transform
        let start = rotate_text.indexOf('(') + 1;
        let end = rotate_text.indexOf('d');
        let deg_text = rotate_text.slice(start, end)
        deg = parseInt(deg_text)
        if(Number.isNaN(deg) == true){
            deg = 0;
        }
        current_meteorite = i;
    }
    deg += 15;
    choice.style.transform = 'rotate(' + deg + 'deg)'
    return deg;
}

const meteor_canvas = document.querySelector('#meteors-light')
const meteor_ctx = meteor_canvas.getContext('2d');

meteor_ctx.beginPath();        
meteor_ctx.moveTo(835, 0);   
meteor_ctx.lineTo(835, 410);
meteor_ctx.strokeStyle = '#FFBC27';
meteor_ctx.lineWidth = 80;  
meteor_ctx.stroke();

function draw_ray(choice, i){
    console.log(deg)
    let complete_meteor = 0;
    if(i == 0 && deg % 360 == 300){
        meteor_ctx.beginPath();        
        meteor_ctx.moveTo(835, 500);   
        meteor_ctx.lineTo(250, 870);
        meteor_ctx.strokeStyle = '#FFBC27';
        meteor_ctx.lineWidth = 80;  
        meteor_ctx.stroke();
    }
    if(i == 1 && deg % 360 == 60){
        meteor_ctx.beginPath();        
        meteor_ctx.moveTo(250, 870);   
        meteor_ctx.lineTo(1380, 1100);
        meteor_ctx.strokeStyle = '#FFBC27';
        meteor_ctx.lineWidth = 80;  
        meteor_ctx.stroke();
    }
    if(i == 2 && deg % 360 == 285){
        meteor_ctx.beginPath();        
        meteor_ctx.moveTo(1380, 1100);   
        meteor_ctx.lineTo(800, 1400);
        meteor_ctx.strokeStyle = '#FFBC27';
        meteor_ctx.lineWidth = 80;  
        meteor_ctx.stroke();
    }
    if(i == 3 && deg % 360 == 90){
        meteor_ctx.beginPath();        
        meteor_ctx.moveTo(800, 1400);   
        meteor_ctx.lineTo(800, 2600);
        meteor_ctx.strokeStyle = '#FFBC27';
        meteor_ctx.lineWidth = 80;  
        meteor_ctx.stroke();
        meteor_comlete()
    }
}

function meteor_comlete(){
    let cursor = document.querySelector('.info img')
    cursor.style.display = 'none'
    let hint_rotate = document.querySelector('.info h2')
    hint_rotate.style.display = 'none'
    let meteor_sign = document.querySelector('.info h1')
    meteor_sign.innerText = 'Свет отражается для доставки на Землю'
    meteor_sign.style.width = '550px'
    meteor_canvas.style.marginTop = '350px'
    hint.style.display = 'none'
    let fireflies_sign = document.querySelector('.fireflies-sign')
    fireflies_sign.innerText = 'Свет не доставлен'
    fireflies_sign.style.top = '350px'
    let grass = document.querySelector('.grass')
    grass.style.marginTop = '-100px'
    let drop_firefly = document.querySelector('.drop-firefly')
    drop_firefly.style.opacity = '1'
    drop_firefly.style.top = '-50px'
    for (let i = 0; i < 20; i++){
        const firefly = document.createElement('div') 
        firefly.className = 'rel firefly'
        let width = Math.floor(Math.random() * (154 - 77 + 1)) + 77;
        let top = Math.floor(Math.random() * (-500 - -2500 + 1)) + -2500;
        let left = Math.floor(Math.random() * (90 - 0 + 1)) + 0;
        firefly.style.width = width + 'px'
        firefly.style.top = top + 'px'
        firefly.style.left = left + '%'
        firefly.style.height = '180px';
        grass.append(firefly)  
    }
    /*grass.addEventListener('mousemove', (event) => {
        const fireflies_data = document.querySelectorAll('.firefly')
        console.log(fireflies_data)
        fireflies_data.forEach((firefly) => {
            let x = firefly.offsetLeft + (firefly.offsetWidth / 2)
            let y = firefly.offsetTop + (firefly.offsetHeight / 2)
            let rad = Math.atan2(event.pageX - x, event.pageY - y)
            let rotate = rad * (180 / Math.PI) * -1
            firefly.style.transform = 'rotate(' + rotate + 'deg)'
        })

    })*/
}

let hint = document.querySelector('.hint')
let hint_counter = 1;
hint.addEventListener('click', (event) => {
    hint_counter++;
    if(hint_counter % 2 == 0){
        hint.innerHTML = '<h1 class="hint-sign">Вернитесь к&nbsp;предыдущему блоку</h1>'
        hint.style.width = '30%'
        hint.style.height = '175px'
        hint.style.left = '66%'
        hint.style.borderRadius = '40px'

    } else{
        hint.innerHTML = '<img src="images/hint.svg"></img>'
        hint.style.width = '95px'
        hint.style.height = '95px'
        hint.style.left = '90%'
        hint.style.borderRadius = '50%'
    }
})

const anglerfishs = document.querySelector('.anglerfishs')
const light = document.querySelector('#light')

for (let i = 0; i < 500; i++){
    const dark = document.createElement('div') 
    dark.className = 'rel dark'
    let top = Math.floor(Math.random() * (1050 - 0 + 1)) + 0;
    let left = Math.floor(Math.random() * (90 - 0 + 1)) + 0;
    dark.style.top = top + 'px'
    dark.style.left = left + '%'
    anglerfishs.append(dark)  
}

let startMouseX = 0;
let startMouseY = 0;

let startOffsetLeft = 0;
let startOffsetTop = 0;

let isDrag = false;

light.addEventListener('mousedown', (event) => {
    console.log('down')
    startMouseX = event.pageX;
    startMouseY = event.pageY;

    startOffsetLeft = light.offsetLeft;
    startOffsetTop = light.offsetTop;

    isDrag = true;

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseup', onMouseUp);
})
let darks = document.querySelectorAll('.dark')

console.log(darks.length)
function onMouseMove(event) {
    if (isDrag == true) {
        const deltaX = event.pageX - startMouseX;
        const deltaY = event.pageY - startMouseY;

        let newLeft = startOffsetLeft + deltaX;
        let newTop = startOffsetTop + deltaY;

        let maxLeft = anglerfishs.offsetWidth - light.offsetWidth;
        let maxTop = anglerfishs.offsetHeight - light.offsetHeight;

        newLeft = Math.max(0, Math.min(maxLeft, newLeft));
        newTop = Math.max(0, Math.min(maxTop, newTop));

        light.style.left = `${newLeft}px`;
        light.style.top = `${newTop}px`;

        let dark = document.querySelector('.dark')
        anglerfishs.appendChild(dark);
        setTimeout(() => {
            dark.remove();
        }, 0)
    }
}


function onMouseUp(event) {
    isDrag = false;
    document.removeEventListener('mousemove', onMouseMove);
    document.removeEventListener('mouseup', onMouseUp);
    let anglerfish_sign = document.querySelector('.anglerfish-sign')
    anglerfish_sign.innerText = 'Во все уголки Земли'
}