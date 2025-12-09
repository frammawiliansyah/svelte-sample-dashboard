/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{html,js,svelte,ts}'],
	theme: {
		extend: {
			colors: {
				primary: {
					DEFAULT: '#4C5424',
					50: '#F5F6F0',
					100: '#E9EBDB',
					200: '#D3D7B7',
					300: '#BDC393',
					400: '#A7AF6F',
					500: '#4C5424',
					600: '#3D4320',
					700: '#2E3218',
					800: '#1F2110',
					900: '#101108'
				},
				secondary: {
					DEFAULT: '#6D7541',
					50: '#F4F5F0',
					100: '#E3E6D6',
					200: '#C7CDAD',
					300: '#ABB484',
					400: '#8F9B5B',
					500: '#6D7541',
					600: '#575E34',
					700: '#414727',
					800: '#2B2F1A',
					900: '#15180D'
				},
				accent: {
					DEFAULT: '#9DA673',
					50: '#F5F6F2',
					100: '#E8EBE0',
					200: '#D1D7C1',
					300: '#BAC3A2',
					400: '#A3AF83',
					500: '#9DA673',
					600: '#7E855C',
					700: '#5F6445',
					800: '#40422E',
					900: '#202117'
				}
			}
		}
	},
	plugins: []
};

