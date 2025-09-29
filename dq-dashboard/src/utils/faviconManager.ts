// Favicon management utility for dynamically updating favicons
export class FaviconManager {
  private static instance: FaviconManager;
  private currentFavicon: string | null = null;

  private constructor() {}

  public static getInstance(): FaviconManager {
    if (!FaviconManager.instance) {
      FaviconManager.instance = new FaviconManager();
    }
    return FaviconManager.instance;
  }

  /**
   * Updates the favicon in the document head
   * @param faviconUrl - URL of the new favicon
   */
  public updateFavicon(faviconUrl: string): void {
    if (this.currentFavicon === faviconUrl) {
      return; // No change needed
    }

    // Remove existing favicon links
    this.removeFaviconLinks();

    // Add new favicon link
    const link = document.createElement('link');
    link.rel = 'icon';
    link.type = this.getFaviconType(faviconUrl);
    link.href = faviconUrl;
    
    document.head.appendChild(link);
    this.currentFavicon = faviconUrl;

    console.log('Favicon updated to:', faviconUrl);
  }

  /**
   * Resets favicon to default
   */
  public resetFavicon(): void {
    this.removeFaviconLinks();
    
    // Add default favicon
    const link = document.createElement('link');
    link.rel = 'icon';
    link.href = '/favicon.ico';
    
    document.head.appendChild(link);
    this.currentFavicon = null;
  }

  /**
   * Updates the page title
   * @param title - New page title
   */
  public updateTitle(title: string): void {
    document.title = title;
  }

  /**
   * Removes all existing favicon links from the document head
   */
  private removeFaviconLinks(): void {
    const existingLinks = document.querySelectorAll('link[rel*="icon"]');
    existingLinks.forEach(link => link.remove());
  }

  /**
   * Determines the MIME type based on file extension
   * @param url - Favicon URL
   * @returns MIME type string
   */
  private getFaviconType(url: string): string {
    const extension = url.split('.').pop()?.toLowerCase();
    
    switch (extension) {
      case 'ico':
        return 'image/x-icon';
      case 'png':
        return 'image/png';
      case 'jpg':
      case 'jpeg':
        return 'image/jpeg';
      case 'gif':
        return 'image/gif';
      case 'svg':
        return 'image/svg+xml';
      default:
        return 'image/x-icon';
    }
  }

  /**
   * Gets the current favicon URL
   */
  public getCurrentFavicon(): string | null {
    return this.currentFavicon;
  }
}

export default FaviconManager.getInstance();