import React, { useMemo, Suspense } from "react";

export interface DynamicComponentLoaderProps {
  url: string;
  props?: Record<string, unknown>;
  onError?: (error: unknown, url: string) => void;
  onSuccess?: (url: string) => void;
}

const isHttpUrl = (u: string) => /^https?:\/\//i.test(u);
const isDev =
  typeof import.meta !== "undefined" &&
  Boolean((import.meta as any).env?.DEV);

/** Dev-only helper: ensure ?import is present for Vite to live-serve source files */
const withImportQuery = (u: string): string => {
  try {
    const base =
      typeof window !== "undefined" ? window.location.origin : "http://localhost";
    const obj = new URL(u, base);
    // If already has ?import, leave as-is
    if (!obj.searchParams.has("import")) {
      obj.search += (obj.search ? "&" : "") + "import";
    }
    // Return path+query to keep it relative for Vite
    return `${obj.pathname}${obj.search}${obj.hash}`;
  } catch {
    // Fallback for non-URL-friendly strings
    return u.includes("?") ? `${u}&import` : `${u}?import`;
  }
};

const DynamicComponentLoader: React.FC<DynamicComponentLoaderProps> = ({
  url,
  props = {},
  onError,
  onSuccess,
}) => {
  // Compute the actual specifier once per URL
  const spec = useMemo(() => {
    if (!url?.trim()) return null;
    const trimmed = url.trim();
    // Dev: load local relative paths with ?import
    // Prod: leave absolute http(s) URLs (CDN/S3 bundles) untouched
    return isDev && !isHttpUrl(trimmed) ? withImportQuery(trimmed) : trimmed;
  }, [url]);

  const DynamicComponent = useMemo<
    React.LazyExoticComponent<React.ComponentType<any>> | null
  >(() => {
    if (!spec) return null;
    return React.lazy(async () => {
      try {
        // @vite-ignore so Vite doesn’t try to statically analyze the path
        const mod: any = await import(/* @vite-ignore */ spec);
        const component = (mod?.default ?? mod) as React.ComponentType<any>;
        onSuccess?.(url);
        return { default: component };
      } catch (err) {
        onError?.(err, url);
        throw err;
      }
    });
  }, [spec, url, onError, onSuccess]);

  if (!DynamicComponent) {
    return <div style={{ color: "red" }}>⚠️ No URL provided</div>;
  }

  return (
    <Suspense fallback={<div>Loading component from: {url}…</div>}>
      {/* key forces clean remount on URL change */}
      <DynamicComponent key={url} {...props} />
    </Suspense>
  );
};

export default DynamicComponentLoader;
