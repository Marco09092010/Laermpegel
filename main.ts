input.onButtonEvent(Button.A, input.buttonEventClick(), function () {
    basic.showNumber(input.soundLevel())
    Laermpegel.push(input.soundLevel())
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
