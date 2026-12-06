"""Browser contract for interface language; run against the assembled site."""
from playwright.sync_api import sync_playwright


def test_languages():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        for locale, expected in [('zh-TW', 'zh-Hant'), ('en-US', 'en'), ('ja-JP', 'en')]:
            context = browser.new_context(locale=locale, viewport={'width': 390, 'height': 844})
            page = context.new_page()
            page.goto('http://127.0.0.1:8765/', wait_until='networkidle')
            actual = page.locator('html').get_attribute('lang')
            assert actual == expected, f'{locale}: expected {expected}, got {actual}'
            toggle = page.get_by_role('button', name='中／EN')
            assert toggle.count() == 1
            toggle.click()
            switched = page.locator('html').get_attribute('lang')
            assert switched != expected
            page.reload(wait_until='networkidle')
            assert page.locator('html').get_attribute('lang') == switched
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
            context.close()
        browser.close()


if __name__ == '__main__':
    test_languages()
