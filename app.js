

let naatIndex = 0;
let audioElement = new Audio('naats/1.mp3')
let masterPlay = document.getElementById('masterPlay')
let myProgressBar = document.getElementById('myProgressBar')
let gif = document.getElementById('gif')
let naatItems = Array.from(document.getElementsByClassName('naatItems'))

let naats = [
    {
        naatName: 'Sarkar Tawaju Farmain',
        coverPath: 'covers/1.png'
    },
    {
        naatName: 'Allah hu Allah hu',
        coverPath: 'covers/2.png'
    },
    {
        naatName: 'Ye Sab Tumhara Karam Hy Aqaa',
        coverPath: 'covers/3.png'
    },
    {
        naatName: 'Rukh Din Hai Ya Mehre Sama',
        coverPath: 'covers/4.png'
    },
    {
        naatName: 'Jaise Mere Sarkar Hain',
        coverPath: 'covers/5.png'
    }
]

let naatName = document.getElementById('singleNaatName')

naatItems.forEach((elem, i) => {
    elem.getElementsByTagName('img')[0].src = naats[i].coverPath
    elem.getElementsByClassName('naatName')[0].textContent = naats[i].naatName
})

let naatItemPlay = Array.from(document.getElementsByClassName('naatItemsPlay'))

masterPlay.addEventListener("click", () => {
    if (audioElement.paused || audioElement.currentTime <= 0) {
        audioElement.play()
        masterPlays()
        gif.style.opacity = 1
        naatName.textContent = naats[naatIndex].naatName
        naatItemPlay[naatIndex].classList.add('fa-circle-pause')
        naatItemPlay[naatIndex].classList.remove('fa-circle-play')
    }

    else {
        audioElement.pause()
        masterPlay.classList.add('fa-circle-play')
        masterPlay.classList.remove('fa-circle-pause')
        gif.style.opacity = 0
        makeAllPlays()
    }
})

audioElement.addEventListener('timeupdate', () => {
    let progress = parseInt((audioElement.currentTime / audioElement.duration) * 100)
    myProgressBar.value = progress
})

myProgressBar.addEventListener('change', () => {
    audioElement.currentTime = myProgressBar.value * audioElement.duration / 100
})


function makeAllPlays() {
    naatItemPlay.forEach((elem) => {
        elem.classList.remove('fa-circle-pause')
        elem.classList.add('fa-circle-play')
    })
}

function masterPlays() {
    masterPlay.classList.remove('fa-circle-play');
    masterPlay.classList.add('fa-circle-pause');
}

naatItemPlay.forEach((elem, index) => {
    elem.addEventListener('click', (e) => {
        if (naatIndex === index && !audioElement.paused) {
            audioElement.pause();
            makeAllPlays();
            masterPlay.classList.add('fa-circle-play');
            masterPlay.classList.remove('fa-circle-pause');
            gif.style.opacity = 0
        } else {
            naatIndex = index;
            audioElement.src = `naats/${naatIndex + 1}.mp3`;
            naatName.textContent = naats[naatIndex].naatName;
            audioElement.play();
            gif.style.opacity = 1
            makeAllPlays();
            elem.classList.add('fa-circle-pause');
            elem.classList.remove('fa-circle-play');
            masterPlays()
        }
    });
})

let nextNaat = document.getElementById('nextNaat')
let previousNaat = document.getElementById('previousNaat')

nextNaat.addEventListener('click', () => {
    makeAllPlays()
    if (naatIndex >= naats.length - 1) {
        naatIndex = 0
    } else {
        naatIndex += 1
    }
    naatItemPlay[naatIndex].classList.add('fa-circle-pause')
    naatItemPlay[naatIndex].classList.remove('fa-circle-play')
    audioElement.src = `naats/${naatIndex + 1}.mp3`
    naatName.textContent = naats[naatIndex].naatName
    audioElement.play()
    gif.style.opacity = 1
    audioElement.currentTime = 0
    masterPlays()

})

previousNaat.addEventListener('click', () => {
    makeAllPlays()
    if (naatIndex <= 0) {
        naatIndex = naats.length - 1;
    } else {
        naatIndex -= 1
    }
    naatItemPlay[naatIndex].classList.add('fa-circle-pause')
    naatItemPlay[naatIndex].classList.remove('fa-circle-play')
    audioElement.src = `naats/${naatIndex + 1}.mp3`
    naatName.textContent = naats[naatIndex].naatName
    audioElement.play()
    gif.style.opacity = 1
    audioElement.currentTime = 0
    masterPlays()
})


audioElement.addEventListener('ended', () => {
    nextNaat.click();
     gif.style.opacity = 1;
});