'use strict';

var LocaleData = {
    locales: {
        // English (United States)
        'en-US': {
        numeral: {
            delimiter: ',',
            decimalMark: '.',
            thousandsGroupStyle: 'thousand',
            decimalScale: 2
        },
        date: {
            pattern: ['m', 'd', 'Y'],
            delimiter: '/'
        },
        time: {
            delimiter: ':',
            format: '12'
        },
        currency: {
            symbol: '$',
            position: 'prefix',
            decimalScale: 2
        },
        phone: {
            regionCode: 'US',
            format: '+{country} ({area}) {local}-{detail}'
        }
    },
        // English (United Kingdom)
        'en-GB': {
        numeral: {
            delimiter: ',',
            decimalMark: '.',
            thousandsGroupStyle: 'thousand',
            decimalScale: 2
        },
        date: {
            pattern: ['d', 'm', 'Y'],
            delimiter: '/'
        },
        time: {
            delimiter: ':',
            format: '24'
        },
        currency: {
            symbol: '£',
            position: 'prefix',
            decimalScale: 2
        },
        phone: {
            regionCode: 'GB',
            format: '+{country} {area} {local}'
        }
    },
        // French (France)
        'fr-FR': {
        numeral: {
            delimiter: ' ',
            decimalMark: ',',
            thousandsGroupStyle: 'thousand',
            decimalScale: 2
        },
        date: {
            pattern: ['d', 'm', 'Y'],
            delimiter: '/'
        },
        time: {
            delimiter: ':',
            format: '24'
        },
        currency: {
            symbol: '€',
            position: 'suffix',
            decimalScale: 2
        },
        phone: {
            regionCode: 'FR',
            format: '+{country} {area} {local}'
        }
    },
        // German (Germany)
        'de-DE': {
        numeral: {
            delimiter: '.',
            decimalMark: ',',
            thousandsGroupStyle: 'thousand',
            decimalScale: 2
        },
        date: {
            pattern: ['d', 'm', 'Y'],
            delimiter: '.'
        },
        time: {
            delimiter: ':',
            format: '24'
        },
        currency: {
            symbol: '€',
            position: 'prefix',
            decimalScale: 2
        },
        phone: {
            regionCode: 'DE',
            format: '+{country} {area} {local}'
        }
    },
        // Spanish (Spain)
        'es-ES': {
        numeral: {
            delimiter: '.',
            decimalMark: ',',
            thousandsGroupStyle: 'thousand',
            decimalScale: 2
        },
        date: {
            pattern: ['d', 'm', 'Y'],
            delimiter: '/'
        },
        time: {
            delimiter: ':',
            format: '24'
        },
        currency: {
            symbol: '€',
            position: 'suffix',
            decimalScale: 2
        },
        phone: {
            regionCode: 'ES',
            format: '+{country} {area} {local}'
        }
    },
        // Chinese (China)
        'zh-CN': {
        numeral: {
            delimiter: ',',
            decimalMark: '.',
            thousandsGroupStyle: 'thousand',
            decimalScale: 2
        },
        date: {
            pattern: ['Y', 'm', 'd'],
            delimiter: '-'
        },
        time: {
            delimiter: ':',
            format: '24'
        },
        currency: {
            symbol: '¥',
            position: 'prefix',
            decimalScale: 2
        },
        phone: {
            regionCode: 'CN',
            format: '+{country} {area} {local}'
        }
    },
        // Japanese (Japan)
        'ja-JP': {
        numeral: {
            delimiter: ',',
            decimalMark: '.',
            thousandsGroupStyle: 'thousand',
            decimalScale: 2
        },
        date: {
            pattern: ['Y', 'm', 'd'],
            delimiter: '/'
        },
        time: {
            delimiter: ':',
            format: '24'
        },
        currency: {
            symbol: '¥',
            position: 'prefix',
            decimalScale: 0
        },
        phone: {
            regionCode: 'JP',
            format: '+{country} {area} {local}'
        }
    },
        // Russian (Russia)
        'ru-RU': {
        numeral: {
            delimiter: ' ',
            decimalMark: ',',
            thousandsGroupStyle: 'thousand',
            decimalScale: 2
        },
        date: {
            pattern: ['d', 'm', 'Y'],
            delimiter: '.'
        },
        time: {
            delimiter: ':',
            format: '24'
        },
        currency: {
            symbol: '₽',
            position: 'suffix',
            decimalScale: 2
        },
        phone: {
            regionCode: 'RU',
            format: '+{country} {area} {local}'
        }
    },
        // Arabic (Egypt)
        'ar-EG': {
        numeral: {
            delimiter: ',',
            decimalMark: '.',
            thousandsGroupStyle: 'thousand',
            decimalScale: 2
        },
        date: {
            pattern: ['d', 'm', 'Y'],
            delimiter: '/'
        },
        time: {
            delimiter: ':',
            format: '24'
        },
        currency: {
            symbol: '£',
            position: 'prefix',
            decimalScale: 2
        },
        phone: {
            regionCode: 'EG',
            format: '+{country} {area} {local}'
        }
    },
        // Hindi (India)
        'hi-IN': {
        numeral: {
            delimiter: ',',
            decimalMark: '.',
            thousandsGroupStyle: 'lakh',
            decimalScale: 2
        },
        date: {
            pattern: ['d', 'm', 'Y'],
            delimiter: '/'
        },
        time: {
            delimiter: ':',
            format: '24'
        },
        currency: {
            symbol: '₹',
            position: 'prefix',
            decimalScale: 2
        },
        phone: {
            regionCode: 'IN',
            format: '+{country} {area} {local}'
        }
    }
    },

    getLocale: function(locale) {
        return this.locales[locale] || this.locales['en-US'];
    },

    detectLocale: function() {
        var lang;
        if (navigator.languages && navigator.languages.length) {
            lang = navigator.languages[0];
        } else {
            lang = navigator.language || navigator.userLanguage || 'en-US';
        }
        
        // Try to find exact match first, then try without region code
        if (this.locales[lang]) {
            return lang;
        }
        
        var baseLang = lang.split('-')[0];
        for (var locale in this.locales) {
            if (locale.startsWith(baseLang + '-')) {
                return locale;
            }
        }
        
        return 'en-US';
    },

    addLocale: function(locale, data) {
        this.locales[locale] = data;
    }
};

module.exports = LocaleData;