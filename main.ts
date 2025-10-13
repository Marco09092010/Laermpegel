input.onButtonEvent(Button.AB, input.buttonEventClick(), function () {
    for (let Wert of Laermpegel) {
        basic.showNumber(Wert)
    }
})
let Ort = 0
let Laermpegel: number[] = []
Laermpegel = []
basic.forever(function () {
    if (input.soundLevel() <= 85) {
        basic.setLedColor(0x00ff00)
    } else if (input.soundLevel() <= 170) {
        basic.setLedColor(0xff8000)
    } else if (input.soundLevel() > 170) {
        basic.setLedColor(0xff0000)
    }
})
basic.forever(function () {
    for (let index = 0; index < 3; index++) {
        for (let index = 0; index < 5; index++) {
            if (input.buttonIsPressed(Button.A) && !(input.buttonIsPressed(Button.B))) {
                basic.showNumber(input.soundLevel())
                Laermpegel.push(input.soundLevel())
                basic.pause(1000)
                basic.showString("safe")
            }
        }
        Ort += 1
    }
})
