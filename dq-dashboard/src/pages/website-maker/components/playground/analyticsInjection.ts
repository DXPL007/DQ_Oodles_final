// Analytics injection utilities for Shadow DOM
import type { ProjectSettings } from '@/components/modal/site-settings';

/**
 * Injects analytics scripts into the shadow DOM for preview
 */
export function injectAnalytics(shadowRoot: ShadowRoot | null, settings: ProjectSettings) {
  if (!shadowRoot || !settings.analytics) return;

  // Remove existing analytics scripts
  removeExistingAnalytics(shadowRoot);

  const headElement = shadowRoot.querySelector('head') || createHeadElement(shadowRoot);
  const bodyElement = shadowRoot.querySelector('body') || shadowRoot;

  // Inject Google Analytics
  if (settings.analytics.googleAnalytics) {
    injectGoogleAnalytics(headElement, settings.analytics.googleAnalytics);
  }

  // Inject Facebook Pixel
  if (settings.analytics.facebookPixel) {
    injectFacebookPixel(headElement, shadowRoot, settings.analytics.facebookPixel);
  }

  // Inject Google Tag Manager
  if (settings.analytics.googleTagManager) {
    injectGoogleTagManager(headElement, shadowRoot, settings.analytics.googleTagManager);
  }

  // Inject custom code
  if (settings.analytics.customCode) {
    injectCustomCode(headElement, settings.analytics.customCode);
  }

  // Inject chat widgets
  if (settings.integrations?.whatsapp) {
    injectWhatsAppWidget(shadowRoot, settings.integrations.whatsapp);
  }

  console.log('📊 Analytics and integrations injected into shadow DOM');
  
  // Log shadow DOM contents for debugging
  logShadowDOMContents(shadowRoot);
}

/**
 * Removes existing analytics scripts from shadow DOM
 */
function removeExistingAnalytics(shadowRoot: ShadowRoot) {
  const existingScripts = shadowRoot.querySelectorAll('script[data-analytics], script[data-integration]');
  existingScripts.forEach(script => script.remove());
  
  const existingWidgets = shadowRoot.querySelectorAll('[data-widget]');
  existingWidgets.forEach(widget => widget.remove());
}

/**
 * Creates head element if it doesn't exist
 */
function createHeadElement(shadowRoot: ShadowRoot): HTMLHeadElement {
  let head = shadowRoot.querySelector('head');
  if (!head) {
    head = document.createElement('head');
    shadowRoot.insertBefore(head, shadowRoot.firstChild);
  }
  return head as HTMLHeadElement;
}

/**
 * Injects Google Analytics (GA4)
 */
function injectGoogleAnalytics(headElement: Element, gaId: string) {
  // Google Analytics gtag script
  const gtagScript = document.createElement('script');
  gtagScript.async = true;
  gtagScript.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`;
  gtagScript.setAttribute('data-analytics', 'google-analytics');
  headElement.appendChild(gtagScript);

  // Google Analytics configuration script
  const configScript = document.createElement('script');
  configScript.setAttribute('data-analytics', 'google-analytics-config');
  configScript.textContent = `
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', '${gaId}', {
      page_title: document.title,
      page_location: window.location.href
    });
    console.log('📈 Google Analytics initialized: ${gaId}');
  `;
  headElement.appendChild(configScript);
  
  console.log('✅ Google Analytics injected successfully:', {
    trackingId: gaId,
    scripts: ['gtag.js', 'config'],
    headElement: headElement
  });
}

/**
 * Injects Facebook Pixel
 */
function injectFacebookPixel(headElement: Element, shadowRoot: ShadowRoot, pixelId: string) {
  // Facebook Pixel script
  const fbScript = document.createElement('script');
  fbScript.setAttribute('data-analytics', 'facebook-pixel');
  fbScript.textContent = `
    !function(f,b,e,v,n,t,s)
    {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};
    if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
    n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t,s)}(window, document,'script',
    'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', '${pixelId}');
    fbq('track', 'PageView');
    console.log('📘 Facebook Pixel initialized: ${pixelId}');
  `;
  headElement.appendChild(fbScript);

  // Facebook Pixel noscript fallback
  const noscript = document.createElement('noscript');
  noscript.innerHTML = `<img height="1" width="1" style="display:none" src="https://www.facebook.com/tr?id=${pixelId}&ev=PageView&noscript=1" />`;
  shadowRoot.appendChild(noscript);
  
  console.log('✅ Facebook Pixel injected successfully:', {
    pixelId: pixelId,
    scripts: ['fbevents.js', 'noscript'],
    headElement: headElement,
    shadowRoot: shadowRoot
  });
}

/**
 * Injects Google Tag Manager
 */
function injectGoogleTagManager(headElement: Element, shadowRoot: ShadowRoot, gtmId: string) {
  // GTM head script
  const gtmHeadScript = document.createElement('script');
  gtmHeadScript.setAttribute('data-analytics', 'google-tag-manager-head');
  gtmHeadScript.textContent = `
    (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
    new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
    j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
    'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
    })(window,document,'script','dataLayer','${gtmId}');
    console.log('🏷️ Google Tag Manager initialized: ${gtmId}');
  `;
  headElement.appendChild(gtmHeadScript);

  // GTM body noscript
  const gtmBodyNoscript = document.createElement('noscript');
  gtmBodyNoscript.innerHTML = `<iframe src="https://www.googletagmanager.com/ns.html?id=${gtmId}" height="0" width="0" style="display:none;visibility:hidden"></iframe>`;
  shadowRoot.appendChild(gtmBodyNoscript);
  
  console.log('✅ Google Tag Manager injected successfully:', {
    containerId: gtmId,
    scripts: ['gtm.js', 'noscript'],
    headElement: headElement,
    shadowRoot: shadowRoot
  });
}

/**
 * Injects custom tracking code
 */
function injectCustomCode(headElement: Element, customCode: string) {
  const customScript = document.createElement('script');
  customScript.setAttribute('data-analytics', 'custom-code');
  customScript.textContent = customCode;
  headElement.appendChild(customScript);
  console.log('✅ Custom tracking code injected successfully:', {
    codeLength: customCode.length,
    headElement: headElement
  });
}

/**
 * Injects WhatsApp chat widget
 */
function injectWhatsAppWidget(shadowRoot: ShadowRoot, whatsappNumber: string) {
  const cleanNumber = whatsappNumber.replace(/[^\d]/g, '');
  
  const whatsappWidget = document.createElement('div');
  whatsappWidget.setAttribute('data-widget', 'whatsapp');
  whatsappWidget.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    z-index: 1000;
    width: 60px;
    height: 60px;
    background-color: #25D366;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    cursor: pointer;
    transition: transform 0.3s ease;
  `;
  
  whatsappWidget.innerHTML = `
    <svg width="30" height="30" viewBox="0 0 24 24" fill="white">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.893 3.488"/>
    </svg>
  `;
  
  whatsappWidget.addEventListener('click', () => {
    window.open(`https://wa.me/${cleanNumber}`, '_blank');
  });
  
  whatsappWidget.addEventListener('mouseenter', () => {
    whatsappWidget.style.transform = 'scale(1.1)';
  });
  
  whatsappWidget.addEventListener('mouseleave', () => {
    whatsappWidget.style.transform = 'scale(1)';
  });
  
  shadowRoot.appendChild(whatsappWidget);
  console.log('✅ WhatsApp widget injected successfully:', {
    phoneNumber: cleanNumber,
    widget: whatsappWidget,
    shadowRoot: shadowRoot
  });
}

/**
 * Logs shadow DOM contents for debugging
 */
function logShadowDOMContents(shadowRoot: ShadowRoot) {
  console.group('🔍 Shadow DOM Analytics Inspection');
  
  // Log all analytics scripts
  const analyticsScripts = shadowRoot.querySelectorAll('script[data-analytics]');
  console.log(`📜 Found ${analyticsScripts.length} analytics scripts:`);
  analyticsScripts.forEach((script, index) => {
    const type = script.getAttribute('data-analytics');
    console.log(`  ${index + 1}. ${type}:`, script);
  });
  
  // Log all widgets
  const widgets = shadowRoot.querySelectorAll('[data-widget]');
  console.log(`🔧 Found ${widgets.length} widgets:`);
  widgets.forEach((widget, index) => {
    const type = widget.getAttribute('data-widget');
    console.log(`  ${index + 1}. ${type}:`, widget);
  });
  
  // Log head element contents
  const headElement = shadowRoot.querySelector('head');
  if (headElement) {
    console.log('📋 Head element contents:', headElement.innerHTML);
  }
  
  // Log all script tags
  const allScripts = shadowRoot.querySelectorAll('script');
  console.log(`⚡ Total scripts in shadow DOM: ${allScripts.length}`);
  
  // Log shadow DOM structure
  console.log('🌐 Complete shadow DOM structure:', shadowRoot);
  console.log('📄 Shadow DOM HTML:', shadowRoot.innerHTML);
  
  console.groupEnd();
}

/**
 * Updates analytics when settings change
 */
export function updateAnalytics(shadowRoot: ShadowRoot | null, settings: ProjectSettings) {
  if (!shadowRoot) return;
  
  // Re-inject all analytics
  injectAnalytics(shadowRoot, settings);
}

/**
 * Manual function to inspect shadow DOM contents - can be called from browser console
 * Usage: window.inspectShadowDOM()
 */
export function inspectShadowDOM() {
  // Find shadow DOM in the page
  const shadowHost = document.querySelector('[data-shadow-host]') || 
                    document.querySelector('#shadow-host') ||
                    document.querySelector('.shadow-host');
  
  if (!shadowHost || !shadowHost.shadowRoot) {
    console.warn('❌ No shadow DOM found. Looking for shadow hosts...');
    const allElements = document.querySelectorAll('*');
    const shadowHosts = Array.from(allElements).filter(el => el.shadowRoot);
    console.log('🔍 Found shadow hosts:', shadowHosts);
    
    if (shadowHosts.length > 0) {
      console.log('📋 Inspecting first shadow host:', shadowHosts[0]);
      if (shadowHosts[0].shadowRoot) {
        logShadowDOMContents(shadowHosts[0].shadowRoot);
      }
    }
    return;
  }
  
  console.log('🎯 Found shadow DOM, inspecting contents...');
  logShadowDOMContents(shadowHost.shadowRoot);
}

// Make inspection function globally available
if (typeof window !== 'undefined') {
  (window as any).inspectShadowDOM = inspectShadowDOM;
  (window as any).logShadowDOM = inspectShadowDOM; // Alternative name
  console.log('🔧 Shadow DOM inspection functions available:');
  console.log('  - window.inspectShadowDOM()');
  console.log('  - window.logShadowDOM()');
}