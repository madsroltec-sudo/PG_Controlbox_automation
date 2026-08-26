def vip_op():
    pins.digital_write_pin(DigitalPin.P1, 1)
    basic.show_leds("""
        . . . # .
        . . # # #
        # . # # .
        # . # # .
        . # . # .
        """)
    basic.pause(2500)
    pins.digital_write_pin(DigitalPin.P1, 0)
    basic.clear_screen()

def on_button_pressed_a():
    løft_op()
    vip_op()
input.on_button_pressed(Button.A, on_button_pressed_a)

def løft_op():
    pins.digital_write_pin(DigitalPin.P0, 1)
    basic.show_leds("""
        . . . # .
        # . # # #
        # . . # .
        # # . # .
        . . . # .
        """)
    basic.pause(2500)
    pins.digital_write_pin(DigitalPin.P0, 0)
    basic.clear_screen()

def on_forever():
    pass
basic.forever(on_forever)
