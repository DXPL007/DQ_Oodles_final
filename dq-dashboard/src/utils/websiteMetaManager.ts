// Website meta management for generated websites

interface ProjectSettings {
  siteName?: string;
  favicon?: string;
  sitemap?: string;
  socialMedia?: {
    facebook?: string;
    twitter?: string;
    instagram?: string;
    linkedin?: string;
  };
  integrations?: {
    whatsapp?: string;
    telegram?: string;
    messenger?: string;
    livechat?: string;
  };
  formSettings?: {
    formId?: string;
    webhookUrl?: string;
  };
  analytics?: {
    googleAnalytics?: string;
    facebookPixel?: string;
    googleTagManager?: string;
    customCode?: string;
  };
}

export class WebsiteMetaManager {
  /**
   * Generates HTML head content for the website based on settings
   * @param settings - Project settings
   * @returns HTML string for the head section
   */
  public static generateHeadHTML(settings: ProjectSettings): string {
    const headElements: string[] = [];

    // Basic meta tags
    headElements.push('<meta charset="utf-8">');
    headElements.push('<meta name="viewport" content="width=device-width, initial-scale=1">');

    // Title
    if (settings.siteName) {
      headElements.push(`<title>${this.escapeHtml(settings.siteName)}</title>`);
    }

    // Favicon
    if (settings.favicon) {
      const faviconType = this.getFaviconType(settings.favicon);
      headElements.push(`<link rel="icon" type="${faviconType}" href="${settings.favicon}">`);
    }

    // Social Media Meta Tags (Open Graph)
    if (settings.siteName) {
      headElements.push(`<meta property="og:title" content="${this.escapeHtml(settings.siteName)}">`);
      headElements.push(`<meta property="og:site_name" content="${this.escapeHtml(settings.siteName)}">`);
    }

    // Social media links (for structured data)
    const socialLinks = this.getSocialMediaLinks(settings);
    if (socialLinks.length > 0) {
      const socialLinksJson = JSON.stringify(socialLinks);
      headElements.push(`
        <script type="application/ld+json">
        {
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "${this.escapeHtml(settings.siteName || '')}",
          "sameAs": ${socialLinksJson}
        }
        </script>
      `);
    }

    // Google Analytics
    if (settings.analytics?.googleAnalytics) {
      const gaId = settings.analytics.googleAnalytics;
      if (gaId.startsWith('G-')) {
        // GA4
        headElements.push(`
          <script async src="https://www.googletagmanager.com/gtag/js?id=${gaId}"></script>
          <script>
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${gaId}');
          </script>
        `);
      } else if (gaId.startsWith('UA-')) {
        // Universal Analytics (legacy)
        headElements.push(`
          <script async src="https://www.googletagmanager.com/gtag/js?id=${gaId}"></script>
          <script>
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${gaId}');
          </script>
        `);
      }
    }

    // Facebook Pixel
    if (settings.analytics?.facebookPixel) {
      const pixelId = settings.analytics.facebookPixel;
      headElements.push(`
        <script>
          !function(f,b,e,v,n,t,s)
          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}(window, document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '${pixelId}');
          fbq('track', 'PageView');
        </script>
        <noscript><img height="1" width="1" style="display:none"
          src="https://www.facebook.com/tr?id=${pixelId}&ev=PageView&noscript=1"
        /></noscript>
      `);
    }

    // Google Tag Manager
    if (settings.analytics?.googleTagManager) {
      const gtmId = settings.analytics.googleTagManager;
      headElements.push(`
        <!-- Google Tag Manager -->
        <script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
        new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
        j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
        'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
        })(window,document,'script','dataLayer','${gtmId}');</script>
      `);
    }

    // Custom tracking code
    if (settings.analytics?.customCode) {
      headElements.push(`
        <!-- Custom Tracking Code -->
        ${settings.analytics.customCode}
      `);
    }

    return headElements.join('\n    ');
  }

  /**
   * Generates body scripts for chat integrations
   * @param settings - Project settings
   * @returns HTML string for body scripts
   */
  public static generateBodyScripts(settings: ProjectSettings): string {
    const bodyElements: string[] = [];

    // Google Tag Manager (noscript)
    if (settings.analytics?.googleTagManager) {
      const gtmId = settings.analytics.googleTagManager;
      bodyElements.push(`
        <!-- Google Tag Manager (noscript) -->
        <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${gtmId}"
        height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
      `);
    }

    // WhatsApp Chat Widget
    if (settings.integrations?.whatsapp) {
      const whatsappNumber = settings.integrations.whatsapp.replace(/[^\d]/g, '');
      bodyElements.push(`
        <div id="whatsapp-chat" style="position: fixed; bottom: 20px; right: 20px; z-index: 1000;">
          <a href="https://wa.me/${whatsappNumber}" target="_blank" 
             style="display: flex; align-items: center; justify-content: center; width: 60px; height: 60px; 
                    background-color: #25D366; border-radius: 50%; text-decoration: none; box-shadow: 0 4px 12px rgba(0,0,0,0.15);">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="white">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
            </svg>
          </a>
        </div>
      `);
    }

    // Telegram Chat Widget
    if (settings.integrations?.telegram) {
      const telegramUsername = settings.integrations.telegram.replace('@', '');
      bodyElements.push(`
        <div id="telegram-chat" style="position: fixed; bottom: 90px; right: 20px; z-index: 1000;">
          <a href="https://t.me/${telegramUsername}" target="_blank"
             style="display: flex; align-items: center; justify-content: center; width: 50px; height: 50px; 
                    background-color: #0088cc; border-radius: 50%; text-decoration: none; box-shadow: 0 4px 12px rgba(0,0,0,0.15);">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
              <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
            </svg>
          </a>
        </div>
      `);
    }

    // Facebook Messenger Widget
    if (settings.integrations?.messenger) {
      const pageId = settings.integrations.messenger;
      bodyElements.push(`
        <!-- Facebook Messenger Widget -->
        <div id="fb-root"></div>
        <div id="fb-customer-chat" class="fb-customerchat"></div>
        <script>
          var chatbox = document.getElementById('fb-customer-chat');
          chatbox.setAttribute("page_id", "${pageId}");
          chatbox.setAttribute("attribution", "biz_inbox");
          
          window.fbAsyncInit = function() {
            FB.init({
              xfbml: true,
              version: 'v18.0'
            });
          };
          
          (function(d, s, id) {
            var js, fjs = d.getElementsByTagName(s)[0];
            if (d.getElementById(id)) return;
            js = d.createElement(s); js.id = id;
            js.src = 'https://connect.facebook.net/en_US/sdk/xfbml.customerchat.js';
            fjs.parentNode.insertBefore(js, fjs);
          }(document, 'script', 'facebook-jssdk'));
        </script>
        <style>
          .fb-customerchat {
            position: fixed;
            bottom: 20px;
            right: 20px;
            z-index: 1000;
          }
        </style>
      `);
    }

    // Live Chat Widget (if provided)
    if (settings.integrations?.livechat) {
      bodyElements.push(`
        <!-- Live Chat Widget -->
        ${settings.integrations.livechat}
      `);
    }

    return bodyElements.join('\n    ');
  }

  /**
   * Escapes HTML special characters
   */
  private static escapeHtml(text: string): string {
    const map: { [key: string]: string } = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, (m) => map[m]);
  }

  /**
   * Gets favicon MIME type from URL
   */
  private static getFaviconType(url: string): string {
    const extension = url.split('.').pop()?.toLowerCase();
    switch (extension) {
      case 'ico': return 'image/x-icon';
      case 'png': return 'image/png';
      case 'jpg':
      case 'jpeg': return 'image/jpeg';
      case 'svg': return 'image/svg+xml';
      default: return 'image/x-icon';
    }
  }

  /**
   * Extracts social media links from settings
   */
  private static getSocialMediaLinks(settings: ProjectSettings): string[] {
    const links: string[] = [];
    if (settings.socialMedia?.facebook) links.push(settings.socialMedia.facebook);
    if (settings.socialMedia?.twitter) links.push(settings.socialMedia.twitter);
    if (settings.socialMedia?.instagram) links.push(settings.socialMedia.instagram);
    if (settings.socialMedia?.linkedin) links.push(settings.socialMedia.linkedin);
    return links;
  }
}

export default WebsiteMetaManager;
