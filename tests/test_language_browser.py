"""Browser contract for interface language and safe preservation of book text."""
import re
from pathlib import Path
from playwright.sync_api import sync_playwright


def test_languages():
    shots = Path('/workspace/ui-polish-2026-12/shots/pdb')
    shots.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        for locale, expected in [('zh-TW', 'zh-Hant'), ('en-US', 'en'), ('ja-JP', 'en')]:
            context = browser.new_context(locale=locale, viewport={'width': 390, 'height': 844})
            page = context.new_page()
            errors = []
            page.on('pageerror', lambda error: errors.append(str(error)))
            page.goto('http://127.0.0.1:8765/', wait_until='networkidle')
            assert page.locator('html').get_attribute('lang') == expected
            toggle = page.get_by_role('button', name='中／EN')
            assert toggle.count() == 1
            assert toggle.bounding_box()['height'] >= 44
            assert page.locator('#projectTab').inner_text() == ('快速專案' if expected == 'zh-Hant' else 'Quick project')
            page.screenshot(path=str(shots / f'lang-{locale}.png'), full_page=True)
            if expected == 'en':
                assert page.locator('#content').get_attribute('placeholder').startswith('Paste text')
                assert page.locator('#pdrText').get_attribute('aria-label') == 'Text'
                assert page.locator('#pdrRich iframe').get_attribute('title') == 'Original book content'
                for tab in page.locator('.toolsbar button').all():
                    tab.click()
                    page.wait_for_timeout(30)
                    # Scan rendered interface; the language switch and unchanged default book title are content exceptions.
                    text = page.locator('body').inner_text().replace('中／EN', '').replace('我的文件', '').replace('新書', '')
                    assert not re.search(r'[\u4e00-\u9fff]', text), (tab.inner_text(), text)
                page.locator('#editorTab').click()
                page.locator('[data-bk="body"]').fill('書名')
                page.wait_for_timeout(50)
                assert page.locator('[data-bk="body"]').input_value() == '書名'
                page.locator('#buildTab').click()
                page.locator('#content').fill('Some sample text')
                with page.expect_download() as download:
                    page.locator('#exportBtn').click()
                sample = str(shots / 'test-book.pdb')
                download.value.save_as(sample)
                page.locator('#readerTab').click()
                page.locator('#pdrFile').set_input_files(sample)
                page.wait_for_selector('#pdrReading:not([hidden])')
                assert 'full text loaded' in page.locator('#pdrStatus').inner_text()
                assert page.locator('#pdrText').inner_text() == 'Some sample text'
                page.locator('#captureTab').click()
                page.locator('#cap-go').click()
                assert 'Select at least one HTML file' in page.locator('#cap-status').inner_text()
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
            toggle.click()
            switched = page.locator('html').get_attribute('lang')
            assert switched != expected
            page.reload(wait_until='networkidle')
            assert page.locator('html').get_attribute('lang') == switched
            assert not errors, errors
            context.close()
        browser.close()


if __name__ == '__main__':
    test_languages()
