/** PixWorx i18n System */
const PixI18n = (() => {
  const STORAGE_KEY = "pixworx-lang";
  const translations = {
    en: {
      "nav.home": "Home",
      "nav.tools": "Tools",
      "nav.faq": "FAQ",
      "nav.about": "About",
      "lang.toggle": "العربية",
      "theme.toggle.light": "Switch to light mode",
      "theme.toggle.dark": "Switch to dark mode",
      "hero.badge": "Free & Open Source",
      "stats.free": "Always Free",
      "stats.uploads": "Server Uploads",
      "stats.formats": "Image Formats",
      "hero.title": "Image Processing,",
      "hero.title2": "Made Simple",
      "hero.desc":
        "Transform, convert, and enhance your images directly in the browser. No uploads to servers. No watermarks. Completely free.",
      "hero.cta": "Explore Tools",
      "hero.cta2": "Learn More",
      "tools.title": "Our ",
      "tools.title2": "Tools",
      "tools.subtitle":
        "Everything you need to process images — right in your browser",
      "tool.converter.name": "Format Converter",
      "tool.converter.desc":
        "Convert between JPG, PNG, WebP, GIF, BMP, TIFF, ICO and more — with transparency & animation preservation.",
      "tool.converter.link": "Convert Now",
      "tool.enhancer.name": "Image Enhancer",
      "tool.enhancer.desc":
        "Upscale images up to 4x with sharpening and denoising filters. Compare before and after in real-time.",
      "tool.enhancer.link": "Enhance Now",
      "tool.pdf.name": "Images to PDF",
      "tool.pdf.desc":
        "Combine multiple images into a single PDF. Drag to reorder pages. Download instantly.",
      "tool.pdf.link": "Create PDF",
      "ad.label": "Advertisement",
      "faq.title": "Frequently Asked Questions",
      "faq.q1": "Is PixWorx really free?",
      "faq.a1":
        "Yes! PixWorx is completely free. All processing happens in your browser — no server uploads, no hidden fees, no watermarks.",
      "faq.q2": "Are my images uploaded to a server?",
      "faq.a2":
        "No. All image processing is done entirely in your browser. Your images never leave your device.",
      "faq.q3": "What image formats are supported?",
      "faq.a3":
        "We support JPG, PNG, WebP, GIF (including animated), BMP, TIFF, ICO, and SVG. The format converter lets you switch between all of these.",
      "faq.q4": "Can I process multiple images at once?",
      "faq.a4":
        "Yes! The Format Converter and Images-to-PDF tool both support batch processing.",
      "faq.q5": "How does the image enhancer work?",
      "faq.a5":
        "The enhancer uses built-in browser processing for sharpening and denoising. You can upscale images to 2x or 4x resolution.",
      "faq.q6": "Does it work on mobile?",
      "faq.a6":
        "Yes! PixWorx is fully responsive and works on any modern browser.",
      "footer.desc":
        "Free, browser-based image processing tools. Your images never leave your device.",
      "footer.tools": "Tools",
      "footer.legal": "Legal",
      "footer.privacy": "Privacy Policy",
      "footer.terms": "Terms of Service",
      "footer.copyright": "© 2026 PixWorx. All rights reserved.",
      "converter.title": "Image Format Converter",
      "converter.desc":
        "Convert your images between formats instantly. Drag & drop or click to upload.",
      "converter.dropzone": "Drag & drop images here",
      "converter.dropzone.or": "or",
      "converter.dropzone.browse": "Choose Files",
      "converter.dropzone.paste": "or paste from clipboard",
      "converter.target": "Convert to:",
      "converter.convert": "Convert",
      "converter.download": "Download",
      "converter.downloadAll": "Download All",
      "converter.warning.transparency":
        "⚠ This format does not support transparency. Transparent areas will become white.",
      "converter.warning.animation":
        "⚠ Animation will be lost in this format. Only the first frame will be saved.",
      "converter.processing": "Converting…",
      "converter.result.title": "Conversion Complete!",
      "converter.back": "Back to Tools",
      "converter.size.before": "Original:",
      "converter.size.after": "New:",
      "enhancer.title": "Image Enhancer & Upscaler",
      "enhancer.desc":
        "Upscale and enhance your images with sharpening and denoising filters.",
      "enhancer.dropzone": "Drag & drop an image here",
      "enhancer.dropzone.or": "or",
      "enhancer.dropzone.browse": "Choose Image",
      "enhancer.dropzone.paste": "or paste from clipboard",
      "enhancer.scale": "Upscale Factor:",
      "enhancer.scale.2x": "2×",
      "enhancer.scale.4x": "4×",
      "enhancer.sharpen": "Sharpen",
      "enhancer.denoise": "Denoise",
      "enhancer.enhance": "Enhance",
      "enhancer.download": "Download Enhanced",
      "enhancer.processing": "Enhancing…",
      "enhancer.result.title": "Enhancement Complete!",
      "enhancer.before": "Original",
      "enhancer.after": "Enhanced",
      "enhancer.back": "Back to Tools",
      "enhancer.slider.instruction": "Drag the slider to compare",
      "pdf.title": "Images to PDF",
      "pdf.desc":
        "Combine multiple images into a single PDF document. Drag to reorder.",
      "pdf.dropzone": "Drag & drop images here",
      "pdf.dropzone.or": "or",
      "pdf.dropzone.browse": "Choose Images",
      "pdf.dropzone.paste": "or paste from clipboard",
      "pdf.reorder": "Drag to reorder pages",
      "pdf.remove": "Remove",
      "pdf.generate": "Generate PDF",
      "pdf.download": "Download PDF",
      "pdf.processing": "Generating PDF…",
      "pdf.result.title": "PDF Created!",
      "pdf.pageCount": "pages",
      "pdf.back": "Back to Tools",
      "pdf.preview": "Page Order Preview",
      "error.fileType": "Unsupported file type. Please use: {types}",
      "error.fileSize": "File too large. Maximum size is {size}MB.",
      "error.noFiles": "Please select at least one file.",
      "error.conversion": "Conversion failed. Please try a different format.",
      "error.enhancement": "Enhancement failed. Please try again.",
      "error.pdf": "PDF generation failed. Please try again.",
      "toast.filesAdded": "{count} file(s) added",
      "toast.fileRemoved": "File removed",
      "toast.copied": "Copied to clipboard",
      "privacy.title": "Privacy Policy",
      "privacy.subtitle": "Last updated: August 2026",
      "privacy.intro":
        "At PixWorx, your privacy is our priority. This Privacy Policy explains how we handle information when you use our website and tools.",
      "privacy.s1.title": "1. Information We Collect",
      "privacy.s1.p1":
        "PixWorx is a client-side image processing tool. We do NOT collect, store, or transmit any personal data or image files to our servers.",
      "privacy.s1.p2":
        "All image processing happens entirely in your browser. Your files never leave your device.",
      "privacy.s2.title": "2. Local Data Storage",
      "privacy.s2.p1":
        "We use localStorage in your browser to save your preferences, such as:",
      "privacy.s2.li1": "Language preference (Arabic or English)",
      "privacy.s2.li2": "Theme preference (Dark or Light mode)",
      "privacy.s2.p2":
        "This data is stored locally on your device and is never sent to any server. You can clear it at any time through your browser settings.",
      "privacy.s3.title": "3. Cookies & Tracking",
      "privacy.s3.p1":
        "PixWorx does not use any cookies or tracking technologies. We do not use Google Analytics, Facebook Pixel, or any other tracking services.",
      "privacy.s4.title": "4. Third-Party Services (Ads)",
      "privacy.s4.p1":
        "We may display advertisements through Google AdSense. Google AdSense may use cookies to serve ads based on your prior visits to our website or other websites. You can opt out of personalized advertising by visiting Google Ads Settings.",
      "privacy.s4.p2":
        "We do not control the data collected by third-party advertisers. Please refer to their respective privacy policies for more information.",
      "privacy.s5.title": "5. Data Security",
      "privacy.s5.p1":
        "Since we do not collect or store any of your data on our servers, there is no risk of data breaches on our end. Your images are processed locally and are never transmitted over the internet.",
      "privacy.s6.title": "6. Children's Privacy",
      "privacy.s6.p1":
        "PixWorx does not knowingly collect any personal information from children under the age of 13. Our service does not require any personal data to function.",
      "privacy.s7.title": "7. Changes to This Policy",
      "privacy.s7.p1":
        "We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated revision date.",
      "privacy.s8.title": "8. Contact Us",
      "privacy.s8.p1":
        "If you have any questions about this Privacy Policy, please contact us through our website.",
      "privacy.back": "Back to Home",
      "terms.title": "Terms of Service",
      "terms.subtitle": "Last updated: August 2026",
      "terms.intro":
        "Welcome to PixWorx. By using our website and tools, you agree to the following terms and conditions.",
      "terms.s1.title": "1. Acceptance of Terms",
      "terms.s1.p1":
        "By accessing and using PixWorx, you accept and agree to be bound by these Terms of Service. If you do not agree with any part of these terms, please do not use our service.",
      "terms.s2.title": "2. Description of Service",
      "terms.s2.p1":
        "PixWorx provides free, browser-based image processing tools including:",
      "terms.s2.li1":
        "Image Format Conversion (JPG, PNG, WebP, GIF, BMP, TIFF, ICO)",
      "terms.s2.li2": "Image Enhancement and Upscaling",
      "terms.s2.li3": "Images to PDF Conversion",
      "terms.s2.p2":
        "All processing is performed locally in your web browser. No files are uploaded to any server.",
      "terms.s3.title": "3. User Responsibilities",
      "terms.s3.p1": "You are responsible for:",
      "terms.s3.li1":
        "Ensuring you have the right to process and use any images you upload",
      "terms.s3.li2":
        "Using the service in compliance with all applicable laws",
      "terms.s3.li3":
        "Not attempting to exploit or misuse the service in any way",
      "terms.s4.title": "4. Intellectual Property",
      "terms.s4.p1":
        "PixWorx and its original content, features, and functionality are owned by PixWorx and are protected by international copyright, trademark, patent, trade secret, and other intellectual property laws.",
      "terms.s4.p2":
        "You retain full ownership of any images you process using our tools. We claim no rights over your content.",
      "terms.s5.title": "5. Limitation of Liability",
      "terms.s5.p1":
        'PixWorx is provided "as is" and "as available" without warranties of any kind. We do not guarantee that the service will be uninterrupted, error-free, or completely secure.',
      "terms.s5.p2":
        "In no event shall PixWorx be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of the service.",
      "terms.s6.title": "6. Service Availability",
      "terms.s6.p1":
        "We strive to keep PixWorx available at all times, but we do not guarantee uninterrupted access. We may suspend or discontinue the service at any time without prior notice.",
      "terms.s7.title": "7. Prohibited Activities",
      "terms.s7.p1": "You agree not to:",
      "terms.s7.li1": "Use the service for any unlawful purpose",
      "terms.s7.li2":
        "Attempt to gain unauthorized access to any part of the service",
      "terms.s7.li3": "Transmit any harmful or malicious content",
      "terms.s7.li4": "Interfere with or disrupt the service or servers",
      "terms.s8.title": "8. Changes to Terms",
      "terms.s8.p1":
        "We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting. Your continued use of the service constitutes acceptance of the modified terms.",
      "terms.s9.title": "9. Contact",
      "terms.s9.p1":
        "For any questions about these Terms of Service, please contact us through our website.",
      "terms.back": "Back to Home",
    },
    ar: {
      "nav.home": "الرئيسية",
      "nav.tools": "الأدوات",
      "nav.faq": "الأسئلة الشائعة",
      "nav.about": "حول",
      "lang.toggle": "English",
      "theme.toggle.light": "التبديل إلى الوضع الفاتح",
      "theme.toggle.dark": "التبديل إلى الوضع الداكن",
      "hero.badge": "مجاني ومفتوح المصدر",
      "stats.free": "مجاني دائمًا",
      "stats.uploads": "رفع للخوادم",
      "stats.formats": "صيغ صور",
      "hero.title": "معالجة الصور،",
      "hero.title2": "بسهولة تامة",
      "hero.desc":
        "حوّل وعالج وحسّن صورك مباشرة في المتصفح. بدون رفع للخوادم. بدون علامات مائية. مجاني تمامًا.",
      "hero.cta": "استكشف الأدوات",
      "hero.cta2": "اعرف المزيد",
      "tools.title": "أدوات",
      "tools.title2": "نا",
      "tools.subtitle": "كل ما تحتاجه لمعالجة الصور — مباشرة في متصفحك",
      "tool.converter.name": "محوّل الصيغ",
      "tool.converter.desc":
        "تحويل بين JPG و PNG و WebP و GIF و BMP و TIFF و ICO والمزيد — مع الحفاظ على الشفافية والحركة.",
      "tool.converter.link": "تحويل الآن",
      "tool.enhancer.name": "محسّن الصور",
      "tool.enhancer.desc":
        "تكبير الصور حتى 4 أضعاف مع تصفية الحدّة وإزالة الضوضاء. قارن بين الأصلي والمحسّن مباشرة.",
      "tool.enhancer.link": "تحسين الآن",
      "tool.pdf.name": "صور إلى PDF",
      "tool.pdf.desc":
        "ادمج صورًا متعددة في ملف PDF واحد. اسحب لإعادة ترتيب الصفحات. حمّل فورًا.",
      "tool.pdf.link": "إنشاء PDF",
      "ad.label": "إعلان",
      "faq.title": "الأسئلة الشائعة",
      "faq.q1": "هل PixWorx مجاني فعلًا؟",
      "faq.a1":
        "نعم! PixWorx مجاني تمامًا. جميع المعالجات تحدث في متصفحك — بدون رفع للخوادم، بدون رسوم خفية، بدون علامات مائية.",
      "faq.q2": "هل يتم رفع صوري إلى خادم؟",
      "faq.a2":
        "لا. جميع معالجات الصور تتم بالكامل في متصفحك. صورك لا تغادر جهازك أبدًا.",
      "faq.q3": "ما صيغ الصور المدعومة؟",
      "faq.a3":
        "ندعم JPG و PNG و WebP و GIF (بما في ذلك المتحركة) و BMP و TIFF و ICO و SVG. محوّل الصيغ يتيح التبديل بين جميع هذه الصيغ.",
      "faq.q4": "هل يمكنني معالجة عدة صور في نفس الوقت؟",
      "faq.a4":
        "نعم! محوّل الصيغ وأداة صور إلى PDF كلاهما يدعم المعالجة المجمّعة.",
      "faq.q5": "كيف يعمل محسّن الصور؟",
      "faq.a5":
        "يستخدم المحسّن معالجات المتصفح المدمجة للحدّة وإزالة الضوضاء. يمكنك تكبير الصور إلى 2 أو 4 أضعاف الدقة الأصلية.",
      "faq.q6": "هل يعمل على الأجهزة المحمولة؟",
      "faq.a6": "نعم! PixWorx متجاوب بالكامل ويعمل على أي متصفح حديث.",
      "footer.desc":
        "أدوات معالجة صور مجانية تعتمد على المتصفح. صورك لا تغادر جهازك.",
      "footer.tools": "الأدوات",
      "footer.legal": "قانوني",
      "footer.privacy": "سياسة الخصوصية",
      "footer.terms": "شروط الخدمة",
      "footer.copyright": "© 2026 PixWorx. جميع الحقوق محفوظة.",
      "converter.title": "محوّل صيغ الصور",
      "converter.desc": "حوّل صورك بين الصيغ فورًا. اسحب وأفلت أو انقر للرفع.",
      "converter.dropzone": "اسحب وأفلت الصور هنا",
      "converter.dropzone.or": "أو",
      "converter.dropzone.browse": "اختر الملفات",
      "converter.dropzone.paste": "أو الصق من الحافظة",
      "converter.target": "تحويل إلى:",
      "converter.convert": "تحويل",
      "converter.download": "تحميل",
      "converter.downloadAll": "تحميل الكل",
      "converter.warning.transparency":
        "⚠ هذه الصيغة لا تدعم الشفافية. المناطق الشفافة ستصبح بيضاء.",
      "converter.warning.animation":
        "⚠ ستفقد الحركة في هذه الصيغة. سيتم حفظ الإطار الأول فقط.",
      "converter.processing": "جاري التحويل…",
      "converter.result.title": "اكتمل التحويل!",
      "converter.back": "العودة إلى الأدوات",
      "converter.size.before": "الأصلي:",
      "converter.size.after": "الجديد:",
      "enhancer.title": "محسّن ومبكّر الصور",
      "enhancer.desc": "كبّر وحسّن صورك بمرشحات الحدّة وإزالة الضوضاء.",
      "enhancer.dropzone": "اسحب وأفلت صورة هنا",
      "enhancer.dropzone.or": "أو",
      "enhancer.dropzone.browse": "اختر صورة",
      "enhancer.dropzone.paste": "أو الصق من الحافظة",
      "enhancer.scale": "معامل التكبير:",
      "enhancer.scale.2x": "٢×",
      "enhancer.scale.4x": "٤×",
      "enhancer.sharpen": "حدّة",
      "enhancer.denoise": "إزالة الضوضاء",
      "enhancer.enhance": "تحسين",
      "enhancer.download": "تحميل المحسّن",
      "enhancer.processing": "جاري التحسين…",
      "enhancer.result.title": "اكتمل التحسين!",
      "enhancer.before": "الأصلي",
      "enhancer.after": "المحسّن",
      "enhancer.back": "العودة إلى الأدوات",
      "enhancer.slider.instruction": "اسحب الشريط للمقارنة",
      "pdf.title": "صور إلى PDF",
      "pdf.desc":
        "ادمج صورًا متعددة في مستند PDF واحد. اسحب لإعادة ترتيب الصفحات.",
      "pdf.dropzone": "اسحب وأفلت الصور هنا",
      "pdf.dropzone.or": "أو",
      "pdf.dropzone.browse": "اختر الصور",
      "pdf.dropzone.paste": "أو الصق من الحافظة",
      "pdf.reorder": "اسحب لإعادة ترتيب الصفحات",
      "pdf.remove": "إزالة",
      "pdf.generate": "إنشاء PDF",
      "pdf.download": "تحميل PDF",
      "pdf.processing": "جاري إنشاء PDF…",
      "pdf.result.title": "تم إنشاء PDF!",
      "pdf.pageCount": "صفحات",
      "pdf.back": "العودة إلى الأدوات",
      "pdf.preview": "معاينة ترتيب الصفحات",
      "error.fileType": "نوع ملف غير مدعوم. يرجى استخدام: {types}",
      "error.fileSize": "الملف كبير جدًا. الحد الأقصى هو {size} ميجابايت.",
      "error.noFiles": "يرجى اختيار ملف واحد على الأقل.",
      "error.conversion": "فشل التحويل. يرجى تجربة صيغة أخرى.",
      "error.enhancement": "فشل التحسين. يرجى المحاولة مرة أخرى.",
      "error.pdf": "فشل إنشاء PDF. يرجى المحاولة مرة أخرى.",
      "toast.filesAdded": "تمت إضافة {count} ملف(ات)",
      "toast.fileRemoved": "تمت إزالة الملف",
      "toast.copied": "تم النسخ إلى الحافظة",
      "privacy.title": "سياسة الخصوصية",
      "privacy.subtitle": "أخر تحديث: أغسطس 2026",
      "privacy.intro":
        "في PixWorx， خصوصيتك أولويتنا. تشرح سياسة الخصوصية هذه كيف نتعامل مع المعلومات عند استخدامك لموقعنا وأداتنا.",
      "privacy.s1.title": "1. المعلومات التي نجمعها",
      "privacy.s1.p1":
        "PixWorx أداة معالجة صور تعمل محليًا في المتصفح. نحن لا نجمع أو نخزّن أو ننقل أي بيانات شخصية أو ملفات صور إلى خوادنا.",
      "privacy.s1.p2":
        "تتم جميع معالجات الصور بالكامل في متصحبك. ملفاتك لا تغرد جهازك أبداًا.",
      "privacy.s2.title": "2. التخزين المحلي للبيانات",
      "privacy.s2.p1": "نستخدم localStorage في متصحبك لحفظ تفضيلاتك， مثل:",
      "privacy.s2.li1": "تفضيل اللغة (العربية أو الإنجليزية)",
      "privacy.s2.li2": "تفضيل المظهر (الوضع الدانن أو الفاتح)",
      "privacy.s2.p2":
        "يتم تخزين هذه البيانات محليًا على جهازك ولا تعقل إلى أي خادم. يمكنك مسحها في أي وقت من إعدادات المتصحب.",
      "privacy.s3.title": "3. ملفات تعريف الارتباط والتتبع",
      "privacy.s3.p1":
        "لا يستخدم PixWorx أي ملفات تعريف ارتباط أو تقنيات تتبع. لا نستخدم Google Analytics أو Facebook Pixel أو أي خدمات تتبع أخرى.",
      "privacy.s4.title": "4. الخدمات الخارجية (إعلانات)",
      "privacy.s4.p1":
        "قد نعرض إعلانات عبر Google AdSense. قد يستخدم Google AdSense ملفات تعريف ارتباط لتقديم إعلانات بناءً على زيارتك السابقة لموقعنا أو مواقع أخرى. يمكنك إلغاء الإعلانات المخصصة من خلال إعدادات إعلانات Google.",
      "privacy.s4.p2":
        "لا نتحكم في البيانات التي يجمعها المعلنون الخارجيون. يرجى الرجوع إلى سياسات الخصوصية الخاصة بهم لمزيد من المعلومات.",
      "privacy.s5.title": "5. أمان البيانات",
      "privacy.s5.p1":
        "بما أننا لا نجمع أو نخزّن أي من بياناتك على خوادنا， فلا يوجد خطر من اختراق البيانات من جانبنا. تتم معالجة صورك محليًا ولا تعقل أبداًا عبر الإنترنت.",
      "privacy.s6.title": "6. خصوصية الأطفال",
      "privacy.s6.p1":
        "لا يجمع PixWorx عن قصد أي معلومات شخصية من الأطفال دون سن 13 عامًا. خدمتنا لا تتطلب أي بيانات شخصية للعمل.",
      "privacy.s7.title": "7. التغييرات على هذه السياسة",
      "privacy.s7.p1":
        "قد نقوم بتحديث سياسة الخصوصية هذه من وقت لوقت. سيتم نشر أي تغييرات على هذه الصفحة مع تاريخ مراجعة محدث.",
      "privacy.s8.title": "8. اتصل بنا",
      "privacy.s8.p1":
        "إذا كان لديك أي أسئلة حول سياسة الخصوصية هذه， يرجى الاتصال بنا عبر موقعنا.",
      "privacy.back": "العودة إلى الرئيسية",
      "terms.title": "شروط الخدمة",
      "terms.subtitle": "آخر تحديث: أغسطس 2026",
      "terms.intro":
        "مرحبًا بك في PixWorx. باستخدامك لموقعنا وأداتنا， أنت توافق على الشروط والأحكام التالية.",
      "terms.s1.title": "1. قبول الشروط",
      "terms.s1.p1":
        "باستخدامك والوصول إلى PixWorx， أنت توافق وتقبل الالتزام بهذه الشروط والأحكام. إذا كنت لا توافق على أي جزء من هذه الشروط， يرجى عدم استخدام خدمتنا.",
      "terms.s2.title": "2. وصف الخدمة",
      "terms.s2.p1":
        "يوفر PixWorx أدوات معالجة صور مجانية تعمل في المتصحب، بما في الترتيب:",
      "terms.s2.li1":
        "تحويل صيغ الصور (JPG و PNG و WebP و GIF و BMP و TIFF و ICO)",
      "terms.s2.li2": "تحسين وتكبير الصور",
      "terms.s2.li3": "تحويل الصور إلى PDF",
      "terms.s2.p2":
        "تتم جميع المعالجات محليًا في متصحب الويب الخاص بك. لا يتم رفع أي ملفات إلى أي خادم.",
      "terms.s3.title": "3. مسؤوليات المستخدم",
      "terms.s3.p1": "أنت مسؤول عن:",
      "terms.s3.li1":
        "التأكيد من أنلك الحق في معالجة واستخدام أي صور تقوم برفعها",
      "terms.s3.li2": "استخدام الخدمة بما يتوافق مع جميع القوانين المعمول بها",
      "terms.s3.li3": "عدم محاولة استغلال أو إساءة استخدام الخدمة بأي شكل",
      "terms.s4.title": "4. الملكية الفكرية",
      "terms.s4.p1":
        "يملك PixWorx ومقاوليه المحتوى الأصلي والميزات والوظائف محمية بقوانين حقوق الملكية الفكرية والعلامات التجارية والبراءات الدولية.",
      "terms.s4.p2":
        "أنت تحتفظ بالملكية الكاملة لأي صور تقوم بمعالجتها باستخدام أداتنا. لا نطالب بأي حقوق على محتواك.",
      "terms.s5.title": "5. حدود المسؤولية",
      "terms.s5.p1":
        'يتم تقديم PixWorx "كما هو" و"كما هو متاح" بدون أي ضمانات من أي نوع. نحن لا نضمن أن الخدمة ستكون غير منقطعة أو خالية من الأخطاء أو آمنة تماماً.',
      "terms.s5.p2":
        "بأي حال من الأحوال لن يكون PixWorx مسؤولًا عن أي أضرار غير مباشرة أو عرضية أو خاصة أو تبعية ناتجة عن استخدامك للخدمة.",
      "terms.s6.title": "6. توفر الخدمة",
      "terms.s6.p1":
        "نسعى جاهدين لإبقاء PixWorx متاحًا في جميع الأوقات， لكننا لا نضمن الوصول بدون انتقاع. قد نستخدم أو نوقف الخدمة في أي وقت دون إشعار مسبق.",
      "terms.s7.title": "7. الأنشطة المحظورة",
      "terms.s7.p1": "أنت توافق على عدم:",
      "terms.s7.li1": "استخدام الخدمة لأي غرض غير قانوني",
      "terms.s7.li2": "محاولة الوصول غير المصرح به إلى أي جزء من الخدمة",
      "terms.s7.li3": "إرسال أي محتوى ضار أو خبيث",
      "terms.s7.li4": "التدخل في الخدمة أو الخوادم أو تعطيلها",
      "terms.s8.title": "8. التغييرات على الشروط",
      "terms.s8.p1":
        "نحتفظ بالحق في تعديل هذه الشروط في أي وقت. ستكون التغييرات فعالة فور نشرها. استمرارك في استخدام الخدمة يشكل قبولًا للشروط المعدلة.",
      "terms.s9.title": "9. اتصل بنا",
      "terms.s9.p1":
        "لأي سئالة حول شروط الخدمة هذه， يرجى الاتصال بنا عبر موقعنا.",
      "terms.back": "العودة إلى الرئيسية",
    },
  };

  let currentLang = localStorage.getItem(STORAGE_KEY) || "en";

  function t(key, params) {
    params = params || {};
    var str =
      (translations[currentLang] && translations[currentLang][key]) ||
      (translations.en && translations.en[key]) ||
      key;
    Object.keys(params).forEach(function (k) {
      str = str.split("{" + k + "}").join(params[k]);
    });
    return str;
  }

  function applyTranslations() {
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      var txt = t(key);
      if (el.tagName === "INPUT" && el.type !== "submit") {
        el.placeholder = txt;
      } else {
        el.textContent = txt;
      }
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria")));
    });
    document.querySelectorAll("[data-i18n-title]").forEach(function (el) {
      el.setAttribute("title", t(el.getAttribute("data-i18n-title")));
    });
    /* Update theme toggle icon tooltip */
    var themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      var isDark =
        document.documentElement.getAttribute("data-theme") === "dark";
      themeBtn.setAttribute(
        "aria-label",
        t(isDark ? "theme.toggle.dark" : "theme.toggle.light"),
      );
    }
  }

  function setLanguage(lang) {
    if (!translations[lang]) return;
    currentLang = lang;
    localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    applyTranslations();
    document.dispatchEvent(
      new CustomEvent("langchange", { detail: { lang: lang } }),
    );
  }

  function getLang() {
    return currentLang;
  }

  function init() {
    setLanguage(currentLang);
  }

  return {
    t: t,
    setLanguage: setLanguage,
    getLang: getLang,
    init: init,
    applyTranslations: applyTranslations,
  };
})();
