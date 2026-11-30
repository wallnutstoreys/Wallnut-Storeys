import Script from "next/script";

/** Microsoft Clarity project ID (heatmaps & session recordings). */
const CLARITY_ID = "zlne3qcowf";

/**
 * Site analytics, mounted once in the root layout.
 * - Microsoft Clarity: always on.
 * - Google Analytics 4: only when NEXT_PUBLIC_GA_ID is set (e.g. G-XXXXXXXXXX).
 */
export default function Analytics() {
    const gaId = process.env.NEXT_PUBLIC_GA_ID;

    return (
        <>
            <Script id="ms-clarity" strategy="afterInteractive">
                {`(function(c,l,a,r,i,t,y){
    c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
    t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
    y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window, document, "clarity", "script", "${CLARITY_ID}");`}
            </Script>

            {gaId && (
                <>
                    <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
                    <Script id="ga4-init" strategy="afterInteractive">
                        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${gaId}');`}
                    </Script>
                </>
            )}
        </>
    );
}
