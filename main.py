def on_mqtt_qos_list_qos0(message):
    basic.show_string("" + (message))
ESP8266_IoT.mqtt_event("testtopic/2",
    ESP8266_IoT.QosList.QOS0,
    on_mqtt_qos_list_qos0)

Temperature = 0
voltage = 0
ESP8266_IoT.init_wifi(SerialPin.P8, SerialPin.P12, BaudRate.BAUD_RATE115200)
ESP8266_IoT.connect_wifi("G", "223334444")
ESP8266_IoT.set_mqtt(ESP8266_IoT.SchemeList.TLS, "0", "user12", "Abc@123456", "")
ESP8266_IoT.connect_mqtt("37108b8b8b524e29aeac65a4aa451e05.s1.eu.hivemq.cloud",
    8883,
    False)
OLED.init(128, 64)
OLED.clear()
if ESP8266_IoT.wifi_state(True):
    basic.show_icon(IconNames.YES)
basic.show_icon(IconNames.NO)

def on_forever():
    global voltage, Temperature
    ESP8266_IoT.publish_mqtt_message("hello", "testtopic/1", ESP8266_IoT.QosList.QOS0)
    voltage = Math.map(pins.analog_read_pin(AnalogReadWritePin.P1),
        0,
        1023,
        0,
        3300)
    Temperature = Math.idiv(voltage - 500, 10)
    basic.show_number(Temperature)
basic.forever(on_forever)
