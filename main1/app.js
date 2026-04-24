const first_player_img = document.querySelector(".first_player");
const second_player_img = document.querySelector(".second_player");
const result_text = document.querySelector(".result");
const btn = document.querySelector("btn");

btn.addEventListener('click', () => {
    const first_player_number = Math.round(Math.random() * 2)
    const second_player_number = Math.round(Math.random() * 2)

    if(first_player_number == 0) {
        first_player_img.setAttribute('src', './img/rock.jpg')
    }else if(first_player_number == 1){
         first_player_img.setAttribute('src', './img/scissors.jpg')
    }else {
         first_player_img.setAttribute('src', './img/paper.jpg')
    }

     if(second_player_number == 0) {
        second_player_img.setAttribute('src', './img/rock.jpg')
    }else if(second_player_number == 1){
         second_player_img.setAttribute('src', './img/scissors.jpg')
    }else {
         second_player_img.setAttribute('src', './img/paper.jpg')
    }

    if(first_player_number == 0 && second_player_number == 1){
        result_text.textContent = 'Birinchi o`yinchi yutdi!'
    } else if(first_player_number == 1 && second_player_number == 2){
        result_text.textContent = 'Birinchi o`yinchi yutdi!'
    } else if(first_player_number == 2 && second_player_number == 0){
        result_text.textContent = 'Birinchi o`yinchi yutdi!'
    }else if(first_player_number == second_player_number){
        result_text.textContent = 'Birinchi o`yinchi yutdi!'
    } else{
        result_text.textContent = 'Ikkinchi o`yinchi yutdi!'
    }
})


