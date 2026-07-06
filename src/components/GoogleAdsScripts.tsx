import { GOOGLE_ADS_CONVERSION_ID } from "@/lib/google-ads";

export function GoogleAdsScripts() {
  return (
    <>
      <script
        async
        src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_CONVERSION_ID}`}
      />
      <script
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GOOGLE_ADS_CONVERSION_ID}');
          `,
        }}
      />
    </>
  );
}
