ESP8266_IoT.MqttEvent("room1/temp", ESP8266_IoT.QosList.Qos0, function (message) {
    OLED.writeStringNewLine(message)
    OLED.newLine()
})
let Temperature = 0
let voltage = 0
ESP8266_IoT.initWIFI(SerialPin.P8, SerialPin.P12, BaudRate.BaudRate115200)
ESP8266_IoT.connectWifi("G", "223334444")
ESP8266_IoT.setMQTT(
ESP8266_IoT.SchemeList.TLS,
"0",
"user12",
"Abc@123456",
""
)
ESP8266_IoT.connectMQTT("37108b8b8b524e29aeac65a4aa451e05.s1.eu.hivemq.cloud", 8883, false)
OLED.init(128, 64)
OLED.clear()
if (ESP8266_IoT.wifiState(true)) {
    basic.showIcon(IconNames.Yes)
} else {
    basic.showIcon(IconNames.No)
}
basic.forever(function () {
    ESP8266_IoT.publishMqttMessage("hello", "testtopic/1", ESP8266_IoT.QosList.Qos0)
    voltage = Math.map(pins.analogReadPin(AnalogReadWritePin.P1), 0, 1023, 0, 3300)
    Temperature = Math.idiv(voltage - 500, 10)
    ESP8266_IoT.publishMqttMessage(convertToText(Temperature), "topic/1", ESP8266_IoT.QosList.Qos0)
    OLED.clear()
    OLED.writeStringNewLine("Temp: ")
    OLED.writeNumNewLine(Temperature)
})
