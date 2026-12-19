"""Prueba funcional del flujo de navegación en un Android con la app instalada."""
import os
import pytest
from appium import webdriver
from appium.options.android import UiAutomator2Options
from appium.webdriver.common.appiumby import AppiumBy
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

@pytest.fixture
def driver():
    caps = {
        "platformName": "Android",
        "appium:automationName": "UiAutomator2",
        "appium:deviceName": os.environ.get("ANDROID_DEVICE_NAME", "Android"),
        "appium:appPackage": "org.biblioteca.mobile.modulo4",
        "appium:appActivity": "com.tns.NativeScriptActivity",
        "appium:noReset": True,
    }
    if os.environ.get("ANDROID_SERIAL"):
        caps["appium:udid"] = os.environ["ANDROID_SERIAL"]
    client = webdriver.Remote(os.environ.get("APPIUM_URL", "http://127.0.0.1:4723"), options=UiAutomator2Options().load_capabilities(caps))
    try:
        yield client
    finally:
        client.quit()

def find(driver, name):
    return WebDriverWait(driver, 20).until(EC.presence_of_element_located((AppiumBy.ACCESSIBILITY_ID, name)))

def test_native_tools_screen(driver):
    find(driver, "tab-home").click()
    find(driver, "tab-modulo4").click()
    assert find(driver, "modulo4-heading").is_displayed()
    assert find(driver, "firebase-activate").is_displayed()
