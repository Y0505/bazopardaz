/* Product option selection and messaging-platform handoff for the WordPress store demo. */
(function () {
  'use strict';
  var buy = document.getElementById('buyOnBale');
  var buyRubika = document.getElementById('buyOnRubika');
  var codeNode = document.getElementById('rubikaProductCode');
  var copyButton = document.getElementById('copyRubikaCode');
  var status = document.getElementById('rubikaCodeStatus');
  var options = document.querySelectorAll('.wp-store-page .size-option');
  if (!options.length) return;

  var BALE_URL = 'https://ble.ir/WordPressPartnerBot?start=product4_size';

  function select(btn) {
    var size = btn.getAttribute('data-size');
    var code = 'P4-' + size;
    options.forEach(function (o) { o.setAttribute('aria-pressed', o === btn ? 'true' : 'false'); });
    if (buy) {
      buy.href = BALE_URL + encodeURIComponent(size);
      buy.setAttribute('aria-label', 'ادامه خرید کتونی سایز ' + btn.textContent.trim() + ' در بازوی بله');
    }
    if (codeNode) codeNode.textContent = code;
    if (copyButton) copyButton.setAttribute('data-code', code);
    if (status) status.textContent = 'کد مربوط به کتونی سایز ' + btn.textContent.trim() + '؛ آن را در گفت‌وگوی ربات روبیکا ارسال کنید.';
    if (buyRubika) buyRubika.setAttribute('aria-label', 'ورود به ربات روبیکا برای مشاهده کتونی سایز ' + btn.textContent.trim());
  }

  options.forEach(function (o) { o.addEventListener('click', function () { select(o); }); });
  var current = document.querySelector('.wp-store-page .size-option[aria-pressed="true"]');
  if (current) select(current);

  if (copyButton && codeNode) {
    copyButton.addEventListener('click', function () {
      var code = copyButton.getAttribute('data-code') || codeNode.textContent.trim();
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(code).then(function () {
          copyButton.textContent = 'کپی شد';
          if (status) status.textContent = 'کد کپی شد؛ حالا آن را در ربات روبیکا ارسال کنید.';
        }).catch(function () {
          if (status) status.textContent = 'کپی خودکار انجام نشد؛ کد را به‌صورت دستی انتخاب و کپی کنید.';
        });
      } else if (status) {
        status.textContent = 'کد را به‌صورت دستی انتخاب و کپی کنید.';
      }
    });
  }
})();
