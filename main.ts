input.onButtonEvent(Button.A, input.buttonEventClick(), function () {
    basic.showNumber(input.soundLevel())
    Laermpegel.push(input.soundLevel())
    basic.pause(1000)
    basic.showString("safe")
})
input.onButtonEvent(Button.AB, input.buttonEventClick(), function () {
    for (let Wert of Laermpegel) {
        basic.showNumber(Wert)
    }
})
input.onButtonEvent(Button.B, input.buttonEventClick(), function () {
	
})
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
