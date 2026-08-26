function Axis_4_Up () {
    basic.showNumber(7)
    pins.digitalWritePin(DigitalPin.P15, 1)
    basic.pause(25000)
    pins.digitalWritePin(DigitalPin.P15, 0)
    basic.clearScreen()
}
function Axis_3_Up () {
    basic.showNumber(5)
    pins.digitalWritePin(DigitalPin.P13, 1)
    basic.pause(25000)
    pins.digitalWritePin(DigitalPin.P13, 0)
    basic.clearScreen()
}
function Axis_2_Up () {
    basic.showNumber(3)
    pins.digitalWritePin(DigitalPin.P8, 1)
    basic.pause(25000)
    pins.digitalWritePin(DigitalPin.P8, 0)
    basic.clearScreen()
}
function Axis_4_Down () {
    basic.showNumber(8)
    pins.digitalWritePin(DigitalPin.P16, 1)
    basic.pause(25000)
    pins.digitalWritePin(DigitalPin.P16, 0)
    basic.clearScreen()
}
function Axis_1_Down () {
    basic.showNumber(2)
    pins.digitalWritePin(DigitalPin.P1, 1)
    basic.pause(25000)
    pins.digitalWritePin(DigitalPin.P1, 0)
    basic.clearScreen()
}
function Axis_1_Up () {
    basic.showNumber(1)
    pins.digitalWritePin(DigitalPin.P0, 1)
    basic.pause(25000)
    pins.digitalWritePin(DigitalPin.P0, 0)
    basic.clearScreen()
}
function Axis_3_Down () {
    basic.showNumber(6)
    pins.digitalWritePin(DigitalPin.P14, 1)
    basic.pause(25000)
    pins.digitalWritePin(DigitalPin.P14, 0)
    basic.clearScreen()
}
function Axis_2_Down () {
    basic.showNumber(4)
    pins.digitalWritePin(DigitalPin.P2, 1)
    basic.pause(25000)
    pins.digitalWritePin(DigitalPin.P2, 0)
    basic.clearScreen()
}
while (true) {
    Axis_1_Up()
    basic.pause(500)
    Axis_2_Up()
    basic.pause(500)
    Axis_1_Down()
    basic.pause(500)
    Axis_2_Down()
    basic.pause(500)
    Axis_3_Up()
    basic.pause(500)
    Axis_4_Up()
    basic.pause(500)
    Axis_3_Down()
    basic.pause(500)
    Axis_4_Down()
    basic.pause(500)
}
