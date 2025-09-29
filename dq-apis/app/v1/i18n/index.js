const i18next = require('i18next')
const Backend = require('i18next-fs-backend')
const i18nextMiddleware = require('i18next-http-middleware')

i18next
	.use(Backend)
	.use(i18nextMiddleware.LanguageDetector)
	.init({
		fallbackLng: 'en',
		detection: {
			order: ['querystring'],
			lookupQuerystring: 'lang'
		},
		backend: {
			// loadPath: './locales/{{lng}}.json'
			loadPath: './app/v1/i18n/{{lng}}.json'

		}
	})

module.exports = i18next  