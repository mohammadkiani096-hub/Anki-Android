(function() {
    // دیکشنری ترجمه - جمله‌های طولانی‌تر باید بالاتر باشند تا تداخلی پیش نیاید
    const translations = {
        "Success rate for each hour of the day.": "نرخ موفقیت در هر ساعت از شبانه‌روز.",
        "Success rate for each hour of the day": "نرخ موفقیت در هر ساعت از شبانه‌روز",
        "Separate suspended/buried cards": "نمایش جداگانه کارت‌های معلق/دفن‌شده",
        "No cards have been studied today.": "امروز هیچ کارتی مطالعه نشده است.",
        "The number of questions you have answered.": "تعداد سوالاتی که پاسخ داده‌اید.",
        "Pass rate of cards with an interval ≥ 1 day.": "نرخ قبولی کارت‌هایی با فاصله تکرار ۱ روز یا بیشتر.",
        "Pass rate of cards with an interval ≥ 1 day": "نرخ قبولی کارت‌هایی با فاصله تکرار ۱ روز یا بیشتر",
        "The number of times you have pressed each button.": "تعداد دفعاتی که هر دکمه را فشار داده‌اید.",
        "The number of new cards you have added.": "تعداد کارت‌های جدیدی که اضافه کرده‌اید.",
        "Delays until review cards are shown again.": "تاخیر تا نمایش مجدد کارت‌های مرور.",
        "The lower the ease, the more frequently a card will appear.": "هرچه سهولت کمتر باشد، کارت بیشتر نمایش داده می‌شود.",
        "The number of cards due in the future": "تعداد کارت‌های آینده",
        "The number of reviews": "تعداد مرورها",
        "The number of cards": "تعداد کارت‌ها",
        "Average time": "میانگین زمان",
        "Time spent": "زمان صرف‌شده",
        "Cards studied": "کارت‌های مطالعه‌شده",
        "Reviews studied": "مرورهای مطالعه‌شده",
        "Hourly Breakdown": "تفکیک ساعتی",
        "Answer Buttons": "دکمه‌های پاسخ",
        "True Retention": "ماندگاری واقعی",
        "Reviews per day": "مرور در روز",
        "Review Count": "تعداد مرور",
        "Card Counts": "تعداد کارت‌ها",
        "Total reviews": "مجموع مرورها",
        "Total cards": "مجموع کارت‌ها",
        "New cards": "کارت‌های جدید",
        "Future Due": "موعدهای آینده",
        "due in the future": "سررسید در آینده",
        "All time": "همه‌ی زمان‌ها",
        "Last 12 months": "۱۲ ماه گذشته",
        "Last 3 months": "۳ ماه گذشته",
        "Last 6 months": "۶ ماه گذشته",
        "Last month": "ماه گذشته",
        "Last week": "هفته گذشته",
        "Last year": "سال گذشته",
        "This month": "این ماه",
        "This week": "این هفته",
        "This year": "امسال",
        "12 months": "۱۲ ماه",
        "3 months": "۳ ماه",
        "6 months": "۶ ماه",
        "1 month": "۱ ماه",
        "1 year": "۱ سال",
        "Intervals": "فاصله‌های تکرار",
        "Retention": "ماندگاری",
        "Yesterday": "دیروز",
        "Tomorrow": "فردا",
        "Today": "امروز",
        "Added": "اضافه‌شده",
        "Total": "مجموع",
        "Average": "میانگین",
        "Relearning": "بازآموزی",
        "Learning": "در حال یادگیری",
        "Suspended": "معلق",
        "Graduated": "تثبیت‌شده",
        "Buried": "دفن‌شده",
        "Filtered": "فیلتر‌شده",
        "Unseen": "دیده‌نشده",
        "Studied": "مطالعه‌شده",
        "Lapsed": "فراموش‌شده",
        "Mature": "بالغ",
        "Young": "جوان",
        "Calendar": "تقویم",
        "Forecast": "پیش‌بینی",
        "Reviews": "مرورها",
        "Review": "مرور",
        "Again": "دوباره",
        "Hard": "سخت",
        "Good": "خوب",
        "Easy": "آسان",
        "New": "جدید",
        "Learn": "یادگیری",
        "September": "سپتامبر", "November": "نوامبر", "December": "دسامبر", "February": "فوریه",
        "January": "ژانویه", "October": "اکتبر", "August": "اوت", "March": "مارس",
        "April": "آوریل", "May": "مه", "June": "ژوئن", "July": "ژوئیه",
        "Sep": "سپتامبر", "Nov": "نوامبر", "Dec": "دسامبر", "Feb": "فوریه",
        "Jan": "ژانویه", "Oct": "اکتبر", "Aug": "اوت", "Mar": "مارس",
        "Apr": "آوریل", "Jun": "ژوئن", "Jul": "ژوئیه",
        "Monday": "دوشنبه", "Tuesday": "سه‌شنبه", "Wednesday": "چهارشنبه", "Thursday": "پنج‌شنبه",
        "Friday": "جمعه", "Saturday": "شنبه", "Sunday": "یک‌شنبه",
        "Mon": "دوشنبه", "Tue": "سه‌شنبه", "Wed": "چهارشنبه", "Thu": "پنج‌شنبه",
        "Fri": "جمعه", "Sat": "شنبه", "Sun": "یک‌شنبه",
        "Seconds": "ثانیه", "Minutes": "دقیقه", "Hours": "ساعت", "Months": "ماه",
        "Years": "سال", "Weeks": "هفته", "Days": "روز",
        "Second": "ثانیه", "Minute": "دقیقه", "Month": "ماه", "Year": "سال",
        "Week": "هفته", "Hour": "ساعت", "Day": "روز",
        "Correct": "درست", "Incorrect": "نادرست", "Cards": "کارت‌ها", "Decks": "دسته‌ها",
        "Search": "جستجو", "Show": "نمایش", "All": "همه", "Card": "کارت", "Deck": "دسته",
        "Ease": "سهولت", "Count": "تعداد",
        "NO DATA": "داده‌ای وجود ندارد", "Time": "زمان"
    };

    // تابع اصلی ترجمه
    function translateNode(node) {
        if (node.nodeType === 3) { // بررسی متن‌ها
            let text = node.nodeValue;
            let changed = false;
            for (const [en, fa] of Object.entries(translations)) {
                if (text.includes(en)) {
                    text = text.split(en).join(fa);
                    changed = true;
                }
            }
            if (changed) node.nodeValue = text;
        } else if (node.nodeType === 1) { // بررسی المان‌ها و ویژگی‌ها
            ['title', 'placeholder', 'aria-label'].forEach(attr => {
                let val = node.getAttribute(attr);
                if (val) {
                    for (const [en, fa] of Object.entries(translations)) {
                        if (val.includes(en)) val = val.split(en).join(fa);
                    }
                    node.setAttribute(attr, val);
                }
            });
            if (node.tagName === 'OPTION') {
                for (const [en, fa] of Object.entries(translations)) {
                    if (node.textContent.includes(en)) {
                        node.textContent = node.textContent.split(en).join(fa);
                    }
                }
            }
            for (let i = 0; i < node.childNodes.length; i++) {
                translateNode(node.childNodes[i]);
            }
        }
    }

    translateNode(document.body);

    if (!window.__vahyamoozObserver) {
        window.__vahyamoozObserver = new MutationObserver((mutations) => {
            mutations.forEach(mutation => {
                mutation.addedNodes.forEach(node => {
                    translateNode(node);
                });
            });
        });
        window.__vahyamoozObserver.observe(document.body, { childList: true, subtree: true });
    }
})();