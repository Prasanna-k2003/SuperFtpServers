// SuperFTPServers Interactive Logic (aligned with reference SuperCloudServer)
// Powered by CELEXSA

document.addEventListener('DOMContentLoaded', () => {
    let currentCurrency = 'INR';
    let currentCycle = 'monthly'; // Default Monthly

    // Navbar scroll effect
    const navbar = document.querySelector('.scs-navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            navbar?.classList.add('scrolled');
        } else {
            navbar?.classList.remove('scrolled');
        }
    });

    function fmtAmount(val, currency) {
        if (currency === 'USD') {
            const n = Number(val);
            return Number.isInteger(n) ? n.toLocaleString('en-US') : n.toFixed(2);
        }
        return Math.round(Number(val)).toLocaleString('en-IN');
    }

    function fmtOrigAmount(val, currency) {
        const orig = Math.round(Number(val) / 0.3);
        if (currency === 'USD') {
            return orig.toLocaleString('en-US');
        }
        return orig.toLocaleString('en-IN');
    }

    function fmtCurrency(val, currency) {
        return (currency === 'USD' ? '$' : '₹') + fmtAmount(val, currency);
    }

    // Currency Switchers (top bar + pricing section tabs)
    const headerCurrencyBtns = document.querySelectorAll('.currency-toggle-btn');
    const pricingCurrencyBtns = document.querySelectorAll('.pricing-currency-btn');

    function syncCurrencyButtons() {
        headerCurrencyBtns.forEach(b => {
            const isMatch = b.getAttribute('data-currency') === currentCurrency;
            b.classList.toggle('active', isMatch);
            b.classList.toggle('btn-primary', isMatch);
            b.classList.toggle('btn-outline-primary', !isMatch);
            b.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
        });
        pricingCurrencyBtns.forEach(b => {
            const isMatch = b.getAttribute('data-currency') === currentCurrency;
            b.classList.toggle('active', isMatch);
            b.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
        });
    }

    // Billing Cycle Switcher (Monthly / Yearly, default Monthly)
    const billingCycleBtns = document.querySelectorAll('.billing-cycle-btn');

    function syncBillingBtns() {
        billingCycleBtns.forEach(b => {
            const isMatch = b.getAttribute('data-cycle') === currentCycle;
            b.classList.toggle('active', isMatch);
            b.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
        });
    }

    billingCycleBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            currentCycle = btn.getAttribute('data-cycle') === 'yearly' ? 'yearly' : 'monthly';
            syncBillingBtns();
            updateAllPrices();
        });
    });

    function updateAllPrices() {
        const sym = currentCurrency === 'USD' ? '$' : '₹';
        const periodLabel = currentCycle === 'yearly' ? '/ year' : '/ month';

        // 1. Pricing cards (INR/USD + Monthly/Yearly, exact table values, crossed-out = displayed / 0.3 rounded)
        document.querySelectorAll('.plan-price-box').forEach(box => {
            const attrName = `data-${currentCurrency.toLowerCase()}-${currentCycle}`;
            const displayed = parseFloat(box.getAttribute(attrName) || '0');

            const origEl = box.querySelector('.plan-original-strike');
            const symEl = box.querySelector('.plan-currency');
            const amtEl = box.querySelector('.plan-amount');
            const periodEl = box.querySelector('.plan-period');
            const subEl = box.querySelector('.plan-sub-period');
            const cardEl = box.closest('.pricing-card');
            const saveTextEl = cardEl?.querySelector('.save-badge-text');

            if (origEl) origEl.textContent = sym + fmtOrigAmount(displayed, currentCurrency);
            if (symEl) symEl.textContent = sym;
            if (amtEl) amtEl.textContent = fmtAmount(displayed, currentCurrency);
            if (periodEl) periodEl.textContent = periodLabel;
            if (subEl) {
                subEl.textContent = currentCycle === 'yearly'
                    ? 'Yearly billing is shown with a 70% saving. Pay monthly or yearly. Storage and bandwidth are shown on each package.'
                    : 'Pay monthly or yearly. Yearly billing is shown with a 70% saving. Storage and bandwidth are shown on each package.';
            }
            if (saveTextEl) saveTextEl.textContent = 'Save 70%';
        });

        // 2. Calculator result
        if (typeof updateCalculatorResult === 'function') {
            updateCalculatorResult();
        }
    }

    function setCurrency(next) {
        currentCurrency = next === 'USD' ? 'USD' : 'INR';
        syncCurrencyButtons();
        updateAllPrices();
    }

    headerCurrencyBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            setCurrency(btn.getAttribute('data-currency'));
        });
    });

    pricingCurrencyBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            setCurrency(btn.getAttribute('data-currency'));
        });
    });

    // Calculator-to-form auto-fill tracking (Item 7)
    const sftpFormSection = document.getElementById('sftp-enquiry');
    const calcFieldNames = ['ExpectedStorage', 'ExpectedBandwidth', 'MaximumFileSize', 'NumberOfUsers'];

    function getCalcFormFields() {
        if (!sftpFormSection) return [];
        return calcFieldNames
            .map(name => sftpFormSection.querySelector(`[name="${name}"]`))
            .filter(Boolean);
    }

    // If user manually types in any of the 4 fields, remove data-autofilled so it stays
    getCalcFormFields().forEach(field => {
        field.addEventListener('input', () => {
            field.removeAttribute('data-autofilled');
        });
    });

    function clearAutoFilledFields() {
        getCalcFormFields().forEach(field => {
            if (field.getAttribute('data-autofilled') === 'true') {
                field.value = '';
                field.removeAttribute('data-autofilled');
            }
        });
    }

    const packageSelect = sftpFormSection?.querySelector('[name="SelectedPackage"]');
    if (packageSelect) {
        packageSelect.addEventListener('change', () => {
            clearAutoFilledFields();
        });
    }

    function selectPlanInForm(planId, calcValues) {
        if (!sftpFormSection) return;
        const select = sftpFormSection.querySelector('[name="SelectedPackage"]');
        if (select) {
            select.value = planId;
        }
        const reqField = sftpFormSection.querySelector('[name="Requirements"]');

        if (calcValues) {
            const pairs = [
                ['ExpectedStorage', calcValues.storageGB + ' GB'],
                ['ExpectedBandwidth', calcValues.bandwidthTB + ' TB'],
                ['MaximumFileSize', calcValues.maxFileGB + ' GB']
            ];
            pairs.forEach(([name, val]) => {
                const field = sftpFormSection.querySelector(`[name="${name}"]`);
                if (field) {
                    field.value = val;
                    field.setAttribute('data-autofilled', 'true');
                }
            });
            if (reqField) {
                const cycleLabel = calcValues.cycle === 'yearly' ? 'Yearly' : 'Monthly';
                reqField.value = `Package: ${calcValues.packageName} | Currency: ${currentCurrency} | Billing: ${cycleLabel} | Price: ${calcValues.priceDisplay} | Storage: ${calcValues.storageGB} GB | Bandwidth: ${calcValues.bandwidthTB} TB | Max File: ${calcValues.maxFileGB} GB`;
            }
        } else {
            clearAutoFilledFields();
            const cardBtn = document.querySelector(`.js-select-plan[data-plan-id="${planId}"]`);
            const priceBox = cardBtn?.closest('.pricing-card')?.querySelector('.plan-price-box');
            if (priceBox && reqField) {
                const planName = priceBox.getAttribute('data-plan-name') || planId;
                const attrName = `data-${currentCurrency.toLowerCase()}-${currentCycle}`;
                const priceVal = parseFloat(priceBox.getAttribute(attrName) || '0');
                const priceStr = fmtCurrency(priceVal, currentCurrency);
                const cycleLabel = currentCycle === 'yearly' ? 'Yearly' : 'Monthly';
                reqField.value = `Package: ${planName} | Currency: ${currentCurrency} | Billing: ${cycleLabel} | Price: ${priceStr} / ${currentCycle === 'yearly' ? 'year' : 'month'}`;
            }
        }
        sftpFormSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    const contactPlanMap = {
        'small-biz': 'Small Business',
        'sme': 'SME',
        'corporate': 'Corporate',
        'custom': 'Custom'
    };

    const contactPlanSpecs = {
        'small-biz': '100 GB Storage, 1 TB Bandwidth, Up to 1 GB Maximum File Size, Up to 100 SFTP Users',
        'sme': '200 GB Storage, 2 TB Bandwidth, Up to 2 GB Maximum File Size, Unlimited SFTP Users',
        'corporate': '500 GB Storage, 5 TB Bandwidth, Up to 5 GB Maximum File Size, Unlimited SFTP Users',
        'custom': 'Custom storage, bandwidth, maximum file size and SFTP user configuration'
    };

    // Hydrate Contact form from URL query parameters on /contact
    const contactFormSection = document.getElementById('contact-enquiry');
    if (contactFormSection) {
        const params = new URLSearchParams(window.location.search);
        const qPlan = params.get('plan');
        if (qPlan) {
            const serviceSelect = contactFormSection.querySelector('[name="ServiceRequired"]');
            if (serviceSelect) serviceSelect.value = 'SFTP Servers';

            const planSelect = contactFormSection.querySelector('[name="PackageOfInterest"]');
            if (planSelect) {
                const options = Array.from(planSelect.options).map(o => o.value);
                if (options.includes(qPlan)) planSelect.value = qPlan;
            }

            const qPrice = params.get('price') || 'Custom quotation required';
            const qCurrency = params.get('currency') || 'INR';
            const qBilling = params.get('billing') || 'Monthly';
            const qSpecs = params.get('specs') || '';
            const msgBox = contactFormSection.querySelector('[name="Requirements"]');
            if (msgBox) {
                msgBox.value =
                    `Selected SFTP Plan: ${qPlan}\n\n` +
                    `Displayed Price: ${qPrice}\n\n` +
                    `Currency: ${qCurrency}\n\n` +
                    `Billing Period: ${qBilling}\n\n` +
                    `Package Configuration:\n${qSpecs}`;
            }
        }
    }

    document.querySelectorAll('.js-select-plan').forEach(btn => {
        btn.addEventListener('click', e => {
            e.preventDefault();
            const planId = btn.getAttribute('data-plan-id') || 'custom';
            const mappedPlan = contactPlanMap[planId] || 'Custom';
            const specsText = contactPlanSpecs[planId] || contactPlanSpecs.custom;
            const cycleLabel = currentCycle === 'yearly' ? 'Yearly' : 'Monthly';
            const unitLabel = currentCycle === 'yearly' ? 'year' : 'month';

            let displayedPrice = 'Custom quotation required';
            if (planId !== 'custom') {
                const priceBox = btn.closest('.pricing-card')?.querySelector('.plan-price-box');
                if (priceBox) {
                    const attrName = `data-${currentCurrency.toLowerCase()}-${currentCycle}`;
                    const priceVal = parseFloat(priceBox.getAttribute(attrName) || '0');
                    displayedPrice = fmtCurrency(priceVal, currentCurrency) + ' / ' + unitLabel;
                }
            }

            const qs = new URLSearchParams({
                plan: mappedPlan,
                price: displayedPrice,
                currency: currentCurrency,
                billing: cycleLabel,
                specs: specsText
            });
            window.location.href = `/contact?${qs.toString()}#contact-enquiry`;
        });
    });

    // Server Management Tiered Support Level preselection
    document.querySelectorAll('.select-mgmt-plan').forEach(btn => {
        btn.addEventListener('click', e => {
            e.preventDefault();
            const level = btn.getAttribute('data-level') || '';
            const mgmtForm = document.getElementById('management-enquiry');
            if (!mgmtForm) return;
            const levelSelect = mgmtForm.querySelector('[name="ManagementSupportLevel"]');
            if (levelSelect && level) {
                levelSelect.value = level;
            }
            mgmtForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });

    // SFTP Plan Calculator (3 sliders: Storage 100-500 GB, Bandwidth 1-5 TB, Max file 1-5 GB; follows currency + billing toggles)
    let updateCalculatorResult = null;
    const calcRoot = document.getElementById('sftp-calculator');
    if (calcRoot) {
        const calcPackages = [
            { id: 'small-biz', name: 'SMALL BIZ', storageGB: 100, bandwidthTB: 1, maxFileGB: 1, usersText: '100 SFTP users', inrMonthly: 2499, inrYearly: 29990, usdMonthly: 33.25, usdYearly: 399 },
            { id: 'sme', name: 'SME', storageGB: 200, bandwidthTB: 2, maxFileGB: 2, usersText: 'Unlimited SFTP users', inrMonthly: 4999, inrYearly: 59990, usdMonthly: 66.58, usdYearly: 799 },
            { id: 'corporate', name: 'CORPORATE', storageGB: 500, bandwidthTB: 5, maxFileGB: 5, usersText: 'Unlimited SFTP users', inrMonthly: 8333, inrYearly: 99990, usdMonthly: 108.25, usdYearly: 1299 }
        ];

        const storageSlider = document.getElementById('calc-storage-slider');
        const storageNum = document.getElementById('calc-storage-num');
        const bandwidthSlider = document.getElementById('calc-bandwidth-slider');
        const bandwidthNum = document.getElementById('calc-bandwidth-num');
        const fileSlider = document.getElementById('calc-file-slider');
        const fileNum = document.getElementById('calc-file-num');

        const priceWrap = document.getElementById('calc-price-wrap');
        const customLabel = document.getElementById('calc-custom-label');
        const usersNote = document.getElementById('calc-users-note');
        const resultSymbol = document.getElementById('calc-currency-symbol');
        const resultPrice = document.getElementById('calc-total-price');
        const resultPeriod = document.getElementById('calc-period');
        const choosePlanBtn = document.getElementById('calc-choose-plan-btn');

        let currentMatched = calcPackages[0];

        function getCalcPrice(pkg) {
            if (currentCurrency === 'USD') {
                return currentCycle === 'yearly' ? pkg.usdYearly : pkg.usdMonthly;
            }
            return currentCycle === 'yearly' ? pkg.inrYearly : pkg.inrMonthly;
        }

        function getAboveCorporatePrice(vals) {
            const rates = currentCurrency === 'USD'
                ? { corp: 108.25, storage: 0.0463, bandwidth: 4.63, maxFile: 4.63 }
                : { corp: 8333, storage: 3.70, bandwidth: 370.44, maxFile: 370.44 };

            const extraStorage = Math.max(0, vals.storageGB - 500);
            const extraBandwidth = Math.max(0, vals.bandwidthTB - 5);
            const extraFile = Math.max(0, vals.maxFileGB - 5);

            const rawMonthly = rates.corp +
                (extraStorage * rates.storage) +
                (extraBandwidth * rates.bandwidth) +
                (extraFile * rates.maxFile);

            const monthly = currentCurrency === 'USD'
                ? Number(rawMonthly.toFixed(2))
                : Math.round(rawMonthly);

            if (currentCycle === 'yearly') {
                return Math.round(monthly * 12 * 0.8);
            }
            return monthly;
        }

        function clamp(val, min, max) {
            if (isNaN(val)) return min;
            return Math.min(max, Math.max(min, val));
        }

        function updateSliderTrackFill(slider) {
            if (!slider) return;
            const min = parseFloat(slider.min || '0');
            const max = parseFloat(slider.max || '100');
            const val = parseFloat(slider.value || '0');
            const pct = max > min ? ((val - min) / (max - min)) * 100 : 0;
            slider.style.setProperty('--slider-progress', `${pct.toFixed(2)}%`);
        }

        function getValues() {
            return {
                storageGB: Math.max(Number(storageSlider.min), Math.round(Number(storageNum.value) || Number(storageSlider.min))),
                bandwidthTB: Math.max(Number(bandwidthSlider.min), Math.round(Number(bandwidthNum.value) || Number(bandwidthSlider.min))),
                maxFileGB: Math.max(Number(fileSlider.min), Math.round(Number(fileNum.value) || Number(fileSlider.min)))
            };
        }

        updateCalculatorResult = function () {
            const vals = getValues();
            const matched = calcPackages.find(p =>
                p.storageGB >= vals.storageGB &&
                p.bandwidthTB >= vals.bandwidthTB &&
                p.maxFileGB >= vals.maxFileGB
            ) || null;

            currentMatched = matched;
            if (matched) {
                const priceVal = getCalcPrice(matched);
                if (priceWrap) priceWrap.hidden = false;
                if (customLabel) customLabel.hidden = true;
                if (resultSymbol) resultSymbol.textContent = currentCurrency === 'USD' ? '$' : '₹';
                if (resultPrice) resultPrice.textContent = fmtAmount(priceVal, currentCurrency);
                if (resultPeriod) resultPeriod.textContent = currentCycle === 'yearly' ? '/ year' : '/ month';
                if (usersNote) {
                    usersNote.textContent = matched.usersText;
                    usersNote.hidden = false;
                }
            } else {
                const priceVal = getAboveCorporatePrice(vals);
                if (priceWrap) priceWrap.hidden = false;
                if (customLabel) customLabel.hidden = true;
                if (resultSymbol) resultSymbol.textContent = currentCurrency === 'USD' ? '$' : '₹';
                if (resultPrice) resultPrice.textContent = fmtAmount(priceVal, currentCurrency);
                if (resultPeriod) resultPeriod.textContent = currentCycle === 'yearly' ? '/ year' : '/ month';
                if (usersNote) {
                    usersNote.textContent = 'Unlimited SFTP users';
                    usersNote.hidden = false;
                }
            }
        };

        function bindPair(slider, numInput) {
            if (!slider || !numInput) return;
            const min = Number(slider.min);
            const max = Number(slider.max);
            updateSliderTrackFill(slider);

            slider.addEventListener('input', () => {
                numInput.value = slider.value;
                updateSliderTrackFill(slider);
                updateCalculatorResult();
            });

            slider.addEventListener('change', () => {
                numInput.value = slider.value;
                updateSliderTrackFill(slider);
                updateCalculatorResult();
            });

            numInput.addEventListener('input', () => {
                const raw = Number(numInput.value);
                if (!isNaN(raw)) {
                    slider.value = String(clamp(raw, min, max));
                    updateSliderTrackFill(slider);
                    updateCalculatorResult();
                }
            });

            numInput.addEventListener('change', () => {
                const raw = Number(numInput.value);
                const val = isNaN(raw) ? min : Math.max(min, Math.round(raw));
                numInput.value = String(val);
                slider.value = String(clamp(val, min, max));
                updateSliderTrackFill(slider);
                updateCalculatorResult();
            });
        }

        bindPair(storageSlider, storageNum);
        bindPair(bandwidthSlider, bandwidthNum);
        bindPair(fileSlider, fileNum);

        choosePlanBtn?.addEventListener('click', () => {
            const vals = getValues();
            const cycleLabel = currentCycle === 'yearly' ? 'Yearly' : 'Monthly';
            const unitLabel = currentCycle === 'yearly' ? 'year' : 'month';
            if (currentMatched) {
                const mappedPlan = contactPlanMap[currentMatched.id] || 'Custom';
                const priceVal = getCalcPrice(currentMatched);
                const priceStr = fmtCurrency(priceVal, currentCurrency) + ' / ' + unitLabel;
                const specsStr = `${vals.storageGB} GB Storage, ${vals.bandwidthTB} TB Bandwidth, Up to ${vals.maxFileGB} GB Maximum File Size, ${currentMatched.usersText}`;
                const qs = new URLSearchParams({
                    plan: mappedPlan,
                    price: priceStr,
                    currency: currentCurrency,
                    billing: cycleLabel,
                    specs: specsStr
                });
                window.location.href = `/contact?${qs.toString()}#contact-enquiry`;
            } else {
                const priceVal = getAboveCorporatePrice(vals);
                const priceStr = fmtCurrency(priceVal, currentCurrency) + ' / ' + unitLabel;
                const specsStr = `${vals.storageGB} GB Storage, ${vals.bandwidthTB} TB Bandwidth, Up to ${vals.maxFileGB} GB Maximum File Size (Custom configuration)`;
                const qs = new URLSearchParams({
                    plan: 'Custom',
                    price: priceStr,
                    currency: currentCurrency,
                    billing: cycleLabel,
                    specs: specsStr
                });
                window.location.href = `/contact?${qs.toString()}#contact-enquiry`;
            }
        });
    }

    syncCurrencyButtons();
    syncBillingBtns();
    updateAllPrices();

    // FAQ Search & Category Filter Pills
    const faqSearchInput = document.getElementById('faqSearch');
    const faqCategoryPills = document.querySelectorAll('.faq-cat-pill');
    const faqItems = document.querySelectorAll('.faq-item-entry');

    function filterFaqs() {
        if (!faqItems.length) return;
        const query = faqSearchInput?.value.toLowerCase().trim() || '';
        const activeCategory = document.querySelector('.faq-cat-pill.active')?.getAttribute('data-category') || 'All';

        faqItems.forEach(item => {
            const cat = item.getAttribute('data-category') || '';
            const questionText = item.querySelector('.accordion-button')?.textContent.toLowerCase() || '';
            const answerText = item.querySelector('.accordion-body')?.textContent.toLowerCase() || '';

            const matchesCategory = (activeCategory === 'All' || cat === activeCategory);
            const matchesQuery = (!query || questionText.includes(query) || answerText.includes(query));

            if (matchesCategory && matchesQuery) {
                item.style.display = '';
                const collapseEl = item.querySelector('.accordion-collapse');
                const btnEl = item.querySelector('.accordion-button');
                if (query.length > 2 && collapseEl && btnEl) {
                    collapseEl.classList.add('show');
                    btnEl.classList.remove('collapsed');
                }
            } else {
                item.style.display = 'none';
            }
        });
    }

    faqSearchInput?.addEventListener('input', filterFaqs);
    faqCategoryPills.forEach(pill => {
        pill.addEventListener('click', () => {
            faqCategoryPills.forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
            filterFaqs();
        });
    });
    filterFaqs();

    // Enquiry forms AJAX submission + inline validation
    document.querySelectorAll('.js-enquiry-form').forEach(form => {
        form.addEventListener('submit', async e => {
            e.preventDefault();

            const statusBox = form.querySelector('.js-form-status');
            const submitBtn = form.querySelector('[type="submit"]');
            form.querySelectorAll('.field-error').forEach(el => { el.textContent = ''; });
            form.querySelectorAll('.form-control, .form-select').forEach(el => { el.classList.remove('is-invalid'); });
            if (statusBox) {
                statusBox.hidden = true;
                statusBox.innerHTML = '';
            }

            let hasError = false;
            form.querySelectorAll('[data-required="true"]').forEach(field => {
                const val = (field.value || '').trim();
                if (!val) {
                    hasError = true;
                    field.classList.add('is-invalid');
                    const err = form.querySelector(`[data-error-for="${field.name}"]`);
                    if (err) err.textContent = 'This field is required.';
                } else if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
                    hasError = true;
                    field.classList.add('is-invalid');
                    const err = form.querySelector(`[data-error-for="${field.name}"]`);
                    if (err) err.textContent = 'Please enter a valid email address.';
                }
            });

            if (hasError) {
                if (statusBox) {
                    statusBox.hidden = false;
                    statusBox.innerHTML = `<div class="alert alert-danger d-flex align-items-center gap-3 p-3 rounded-3 mb-4"><i class="bi bi-exclamation-triangle-fill fs-4 text-danger flex-shrink-0"></i><div>Please complete all required fields.</div></div>`;
                }
                return;
            }

            const originalHtml = submitBtn ? submitBtn.innerHTML : '';
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span> Submitting...';
            }

            try {
                const formData = new FormData(form);
                const response = await fetch(form.getAttribute('action') || '/enquiry/submit', {
                    method: 'POST',
                    headers: {
                        'X-Requested-With': 'XMLHttpRequest',
                        'Accept': 'application/json'
                    },
                    body: formData
                });

                const data = await response.json();
                if (response.ok && data.success) {
                    if (statusBox) {
                        statusBox.hidden = false;
                        statusBox.innerHTML = `<div class="alert alert-success d-flex align-items-start gap-3 p-4 rounded-4 shadow-sm mb-4"><i class="bi bi-check-circle-fill text-success fs-2 flex-shrink-0"></i><div><h5 class="alert-heading fw-bold mb-1">Request Received</h5><p class="mb-0">${data.message || 'Thank you. Your enquiry has been received.'}</p></div></div>`;
                    }
                    form.reset();
                    getCalcFormFields().forEach(f => f.removeAttribute('data-autofilled'));
                } else {
                    if (data && data.errors) {
                        Object.keys(data.errors).forEach(key => {
                            const field = form.querySelector(`[name="${key}"]`);
                            const err = form.querySelector(`[data-error-for="${key}"]`);
                            if (field) field.classList.add('is-invalid');
                            if (err && data.errors[key]?.length) err.textContent = data.errors[key][0];
                        });
                    }
                    if (statusBox) {
                        statusBox.hidden = false;
                        statusBox.innerHTML = `<div class="alert alert-danger d-flex align-items-center gap-3 p-3 rounded-3 mb-4"><i class="bi bi-exclamation-triangle-fill fs-4 text-danger flex-shrink-0"></i><div>Please check the highlighted fields and try again.</div></div>`;
                    }
                }
            } catch {
                if (statusBox) {
                    statusBox.hidden = false;
                    statusBox.innerHTML = `<div class="alert alert-danger d-flex align-items-center gap-3 p-3 rounded-3 mb-4"><i class="bi bi-exclamation-triangle-fill fs-4 text-danger flex-shrink-0"></i><div>Unable to submit right now. Please try again or contact us on WhatsApp.</div></div>`;
                }
            } finally {
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalHtml;
                }
            }
        });
    });
});
