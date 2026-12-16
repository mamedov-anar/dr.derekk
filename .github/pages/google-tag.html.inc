<!-- Google Tag Manager -->
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied'
  });

  for (const [field, address] of [
    ['page_location', location.href],
    ['page_referrer', document.referrer]
  ]) {
    // Drop query strings created by native contact form submissions.
    if (/[?&](Name|Email|Phone(?:\+|%20)number|Subject|Message)=/.test(address)) {
      const url = new URL(address);
      gtag('set', field, url.origin + url.pathname);
    }
  }
  gtag('js', new Date());
</script>
<script async src="https://www.googletagmanager.com/gtm.js?id=GTM-TRZBFSW4"></script>
<!-- End Google Tag Manager -->
