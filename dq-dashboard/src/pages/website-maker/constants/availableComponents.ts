// List of available components for the Add Component modal in the website builder sidebar
// Extend this list as needed for your project
export const AVAILABLE_COMPONENTS = [
	{
		name: 'Navbar',
		label: 'Navigation Bar',
		image: '/images/components/about.png',
		cdn_paths: {
			external: {
				js: 'external/template2/components/Navbar/Navbar.bundle.js',
				css: 'external/template2/components/Navbar/Navbar.css',
			},
		},
		data: {
			logo: {
				value: '',
				alt: { value: 'Company Logo', style: {} },
				style: {},
				keyword: 'professional business logo'
			},
			navItems: [
				{
					value: 'Home',
					href: '#home',
					style: {},
					hasDropdown: true,
					action: {
						type: 'scroll_to_component',
						name: 'Home Navigation',
						target: 'home',
						options: { smooth: true, offset: -80 }
					}
				},
				{
					value: 'About us',
					href: '#about',
					style: {},
					action: {
						type: 'scroll_to_component',
						name: 'About Navigation',
						target: 'about',
						options: { smooth: true, offset: -80 }
					}
				},
				{
					value: 'Services',
					href: '#services',
					style: {},
					action: {
						type: 'scroll_to_component',
						name: 'Services Navigation',
						target: 'services',
						options: { smooth: true, offset: -80 }
					}
				},
				{
					value: 'Pages',
					href: '#pages',
					style: {},
					hasDropdown: true,
					action: {
						type: 'scroll_to_component',
						name: 'Pages Navigation',
						target: 'pages',
						options: { smooth: true, offset: -80 }
					}
				},
				{
					value: 'Contact Us',
					href: '#contact',
					style: {},
					action: {
						type: 'scroll_to_component',
						name: 'Contact Navigation',
						target: 'contact',
						options: { smooth: true, offset: -80 }
					}
				}
			],
			socialLinks: [
				{
					platform: 'twitter',
					url: 'https://twitter.com/yourcompany',
					style: {},
					keyword: 'social media link'
				},
				{
					platform: 'facebook',
					url: 'https://facebook.com/yourcompany',
					style: {},
					keyword: 'social media link'
				},
				{
					platform: 'instagram',
					url: 'https://instagram.com/yourcompany',
					style: {},
					keyword: 'social media link'
				}
			],
			background: {
				value: '#000000',
				style: { backgroundColor: '#000000' }
			},
			sectionBackground: {
				value: '#000000',
				style: { backgroundColor: '#000000' }
			},
			extraStyles: {
				colors: {
					primary: '#9EF01A',
					background: '#000000',
					foreground: '#FFFFFF',
					accent: '#9EF01A'
				},
				extraColors: {},
				fonts: { primary: 'Inter, sans-serif', secondary: 'Georgia, serif' }
			}
		},
	},
	{
		name: 'Footer',
		label: 'Footer Section',
		image: '/images/components/footer.png',
		cdn_paths: {
			external: {
				js: 'external/template2/components/Footer/Footer.bundle.js',
				css: 'external/template2/components/Footer/Footer.css',
			},
		},
		data: {
			headline: {
				value: "Let's achieve social media",
				style: {}
			},
			highlightedText: {
				value: "excellence",
				style: {}
			},
			emailPlaceholder: {
				value: "Enter Your Email",
				style: {}
			},
			quickLinksTitle: {
				value: "Quick Link",
				style: {}
			},
			servicesTitle: {
				value: "Services",
				style: {}
			},
			supportTitle: {
				value: "Support",
				style: {}
			},
			quickLinks: [
				{ 
					value: "Home", 
					href: "#home", 
					style: {},
					action: {
						type: "scroll_to_component",
						name: "Quick Link: Home",
						target: "home",
						options: { smooth: true, offset: -80 }
					}
				},
				{ 
					value: "About us", 
					href: "#about", 
					style: {},
					action: {
						type: "scroll_to_component",
						name: "Quick Link: About Us",
						target: "about",
						options: { smooth: true, offset: -80 }
					}
				},
				{ 
					value: "Services", 
					href: "#services", 
					style: {},
					action: {
						type: "scroll_to_component",
						name: "Quick Link: Services",
						target: "services",
						options: { smooth: true, offset: -80 }
					}
				},
				{ 
					value: "Blog", 
					href: "#blog", 
					style: {},
					action: {
						type: "scroll_to_component",
						name: "Quick Link: Blog",
						target: "testimonials",
						options: { smooth: true, offset: -80 }
					}
				}
			],
			servicesLinks: [
				{ 
					value: "Social Media Marketing", 
					href: "#social-media-marketing", 
					style: {},
					action: {
						type: "scroll_to_component",
						name: "Service Link: Social Media Marketing",
						target: "services",
						options: { smooth: true, offset: -80 }
					}
				},
				{ 
					value: "Hashtag research", 
					href: "#hashtag-research", 
					style: {},
					action: {
						type: "scroll_to_component",
						name: "Service Link: Hashtag Research",
						target: "services",
						options: { smooth: true, offset: -80 }
					}
				},
				{ 
					value: "Social Media Research", 
					href: "#social-media-research", 
					style: {},
					action: {
						type: "scroll_to_component",
						name: "Service Link: Social Media Research",
						target: "services",
						options: { smooth: true, offset: -80 }
					}
				},
				{ 
					value: "Social media strategy", 
					href: "#social-media-strategy", 
					style: {},
					action: {
						type: "scroll_to_component",
						name: "Service Link: Social Media Strategy",
						target: "services",
						options: { smooth: true, offset: -80 }
					}
				}
			],
			supportLinks: [
				{ 
					value: "Help", 
					href: "#help", 
					style: {},
					action: {
						type: "navigate_to_page",
						name: "Support Link: Help",
						target: "/contact",
						options: {}
					}
				},
				{ 
					value: "Privacy Policy", 
					href: "#privacy", 
					style: {},
					action: {
						type: "navigate_to_page",
						name: "Support Link: Privacy Policy",
						target: "/privacy",
						options: {}
					}
				},
				{ 
					value: "Term's & Condition", 
					href: "#terms", 
					style: {},
					action: {
						type: "navigate_to_page",
						name: "Support Link: Terms & Condition",
						target: "/terms",
						options: {}
					}
				},
				{ 
					value: "Contact Us", 
					href: "#contact", 
					style: {},
					action: {
						type: "navigate_to_page",
						name: "Support Link: Contact Us",
						target: "/contact",
						options: {}
					}
				}
			],
			brandName: {
				value: "artistic",
				style: {}
			},
			phoneNumber: {
				value: "+123 456 789",
				style: {}
			},
			emailAddress: {
				value: "infodomain@gmail.com",
				style: {}
			},
			socialLinks: [
				{ 
					platform: "Facebook", 
					text: "f Facebook", 
					href: "#", 
					style: {},
					action: {
						type: "navigate_to_page",
						name: "Social Link: Facebook",
						target: "https://facebook.com/",
						options: {
							newTab: true,
							noopener: true,
							noreferrer: true
						}
					}
				},
				{ 
					platform: "Instagram", 
					text: "Instagram", 
					href: "#", 
					style: {},
					action: {
						type: "navigate_to_page",
						name: "Social Link: Instagram",
						target: "https://instagram.com/",
						options: {
							newTab: true,
							noopener: true,
							noreferrer: true
						}
					}
				},
				{ 
					platform: "Twitter", 
					text: "X Twitter", 
					href: "#", 
					style: {},
					action: {
						type: "navigate_to_page",
						name: "Social Link: Twitter",
						target: "https://twitter.com/",
						options: {
							newTab: true,
							noopener: true,
							noreferrer: true
						}
					}
				}
			],
			copyright: {
				value: "Copyright (c) 2024 All Rights Reserved.",
				style: {}
			}
		},
	},
	
	// Add more components as needed
];