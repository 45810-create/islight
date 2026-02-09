input.onSound(DetectedSound.Loud, function () {
    if (isLight) {
        pins.digitalWritePin(DigitalPin.P1, 0)
        isLight = 0
    } else {
        pins.digitalWritePin(DigitalPin.P1, 1)
        isLight = 1
    }
})
let isLight = 0
isLight = 0
basic.forever(function () {
	
})
