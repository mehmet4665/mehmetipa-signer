import { useAppLanguage } from '@/lib/app-language'

/** Server-rendered product information for visitors and search crawlers. */
export function SeoLandingContent() {
  const english = useAppLanguage() === 'en'
  const t = (tr: string, en: string) => english ? en : tr

  const steps = [
    [t('Hesap oluştur ve giriş yap', 'Create an account and sign in'), t('Oyun kataloğunu ve herkese açık bilgileri inceleyebilirsin. İmzalama araçları için üye hesabınla giriş yap.', 'Browse public information and the game catalogue. Sign in to access signing tools.')],
    [t('IPA dosyanı seç', 'Choose your IPA file'), t('İmzalamak istediğin iOS uygulamasının .ipa dosyasını cihazından seç.', 'Select the .ipa file for the iOS app you want to sign.')],
    [t('Sertifika ve profili kontrol et', 'Check the certificate and profile'), t('İmzalama sertifikasının ve provisioning profilinin uygulama kimliği ve hedef cihazla uyumlu olması gerekir.', 'The signing certificate and provisioning profile must match the app identifier and target device.')],
    [t('İmzala ve indir', 'Sign and download'), t('Uyumlu bilgilerle imzalama işlemini başlat. İşlem tamamlandığında oluşturulan IPA dosyasını indir.', 'Start signing with compatible credentials and download the resulting IPA when the process finishes.')],
  ]

  const questions = [
    [t('Mehmet IPA nedir?', 'What is Mehmet IPA?'), t('Mehmet IPA; iOS IPA imzalama araçlarını, üyelik ve VIP erişim alanını, oyun kataloğunu ve kullanım rehberlerini bir araya getiren bir platformdur. Herkese açık içerikleri inceleyebilir, imzalama araçları için üye hesabınla giriş yapabilirsin.', 'Mehmet IPA brings iOS IPA signing tools, member and VIP access, a game catalogue, and practical guides together in one platform. Browse public content and sign in to access signing tools.')],
    [t('IPA imzalamak için neler gerekir?', 'What do I need to sign an IPA?'), t('Genellikle imzalanacak .ipa dosyası, geçerli bir Apple imzalama sertifikası (.p12 veya .pfx) ve uygulamayla uyumlu bir provisioning profili gerekir. Sertifika, profil, uygulama kimliği ve cihaz koşulları eşleşmelidir.', 'You generally need the .ipa file, a valid Apple signing certificate (.p12 or .pfx), and a compatible provisioning profile. The certificate, profile, app identifier, and device requirements must match.')],
    [t('Mehmet IPA için Mac veya Xcode gerekli mi?', 'Do I need a Mac or Xcode?'), t('Tarayıcı tabanlı imzalama akışı, imzalama motorunu WebAssembly ile tarayıcıda çalıştırır. Bu akış için Mac veya Xcode zorunlu değildir.', 'The browser-based signing workflow runs its signing engine in WebAssembly in the browser. A Mac or Xcode is not required for this workflow.')],
    [t('IPA dosyam sunucuda saklanıyor mu?', 'Is my IPA stored on the server?'), t('Mehmet IPA’nın normal tarayıcı tabanlı imzalama akışında IPA ve kişisel imzalama bilgileri cihazındaki tarayıcıda işlenir. Dosyalarını ve sertifika parolalarını kimseyle paylaşma; yalnızca resmi siteyi kullan.', 'In Mehmet IPA’s normal browser-based signing workflow, the IPA and personal signing information are processed in the browser on your device. Do not share your files or certificate passwords; use the official website only.')],
    [t('iPhone ve iPad üzerinden kullanılabilir mi?', 'Can I use Mehmet IPA on iPhone and iPad?'), t('Site mobil ekranlara uyumludur. Büyük IPA dosyalarında tarayıcı belleği ve cihaz performansı sınırlayıcı olabilir. Büyük dosyalar için güncel masaüstü Chrome veya Edge daha uygun olabilir.', 'The website is adapted for mobile screens. Browser memory and device performance can limit large IPA files. A current desktop version of Chrome or Edge may work better with large files.')],
    [t('VIP üyelik ne sağlar?', 'What does VIP membership provide?'), t('Üyelik alanı hesap ve erişim yönetimini sağlar. VIP planında sunulan sertifika erişimi ve ilgili özellikler, hesabının geçerli üyelik durumuna bağlıdır. Güncel koşullar için site içindeki üyelik alanını kontrol et.', 'The member area provides account and access management. Certificate access and related VIP features depend on your account’s active membership status. Check the membership area for current terms.')],
  ]

  return (
    <section aria-labelledby="mi-seo-title" className="mi-seo mx-auto my-10 max-w-6xl border-t border-white/10 px-1 pt-10 sm:my-14 sm:pt-14">
      <div className="max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[.2em] text-cyan-300">MEHMET IPA</p>
        <h2 id="mi-seo-title" className="mt-3 text-2xl font-black tracking-tight text-white sm:text-3xl">
          {t('Mehmet IPA ile iOS IPA imzalama ve oyun rehberleri', 'iOS IPA signing and game guides with Mehmet IPA')}
        </h2>
        <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">
          {t(
            'Mehmet IPA, iPhone ve iPad uygulamaları için IPA imzalama sürecini, üyelik tabanlı erişim alanını, oyun kataloğunu ve kullanım rehberlerini bir araya getirir. Ziyaretçiler herkese açık oyun ve bilgilendirme içeriklerini inceleyebilir; imzalama araçlarını kullanmak isteyen üyeler hesaplarıyla giriş yapabilir.',
            'Mehmet IPA brings together the IPA signing workflow for iPhone and iPad apps, a membership area, a game catalogue, and practical guides. Visitors can browse public content; members can sign in to use the signing tools.'
          )}
        </p>
        <div className="mt-5 flex flex-wrap gap-3 text-sm">
          <a href="#member-access" className="inline-flex min-h-10 items-center rounded-xl bg-violet-500 px-4 py-2 font-semibold text-white transition hover:bg-violet-400">
            {t('Üyelik alanına git', 'Go to member access')}
          </a>
          <a href="https://github.com/mehmet4665/mehmetipa-signer" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center rounded-xl border border-white/15 bg-white/[.04] px-4 py-2 font-semibold text-slate-200 transition hover:bg-white/[.08]">
            {t('GitHub proje sayfası', 'GitHub project')}
          </a>
        </div>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <article className="rounded-2xl border border-white/10 bg-white/[.035] p-5">
          <h3 className="text-lg font-bold text-white">{t('IPA imzalama nasıl çalışır?', 'How does IPA signing work?')}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            {t('IPA, iOS uygulamalarının dağıtım paketidir. İmzalama sırasında uygulama paketi, Apple imzalama sertifikası ve uygun provisioning profili birlikte kullanılır. Sertifikanın iptal edilmesi, profilin süresinin dolması veya cihazın profilde bulunmaması kurulum ve açılışı etkileyebilir.', 'An IPA is the distribution package for an iOS app. Signing uses the app package together with an Apple signing certificate and a compatible provisioning profile. A revoked certificate, expired profile, or device missing from the profile can affect installation and launch.')}
          </p>
        </article>
        <article className="rounded-2xl border border-white/10 bg-white/[.035] p-5">
          <h3 className="text-lg font-bold text-white">{t('Tarayıcıda yerel imzalama', 'Local signing in the browser')}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            {t('Mehmet IPA’nın mevcut tarayıcı imzalama akışı, zsign motorunu WebAssembly ile cihazındaki tarayıcıda çalıştırır. Normal imzalama işlemi için uzak bir Mac veya Xcode oturumu gerekmez. Sonuç dosyası işlem tamamlandığında tarayıcı üzerinden indirilir.', 'Mehmet IPA’s current browser signing workflow runs the zsign engine in WebAssembly inside your browser. A remote Mac or Xcode session is not required for normal signing. The output file is downloaded through the browser when the process finishes.')}
          </p>
        </article>
        <article className="rounded-2xl border border-white/10 bg-white/[.035] p-5">
          <h3 className="text-lg font-bold text-white">{t('Oyun kataloğu ve rehberler', 'Game catalogue and guides')}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            {t('Ana sayfadaki katalogda Nintendo Switch sürümü bulunan oyunlar ve Resident Evil serisinden seçili yapımlar listelenir. Platform ve uyumluluk bilgilerini kontrol ederek cihazına uygun rehberleri takip edebilirsin.', 'The homepage catalogue lists games available on Nintendo Switch and selected titles from the Resident Evil series. Check platform and compatibility information before following guides for your device.')}
          </p>
        </article>
        <article className="rounded-2xl border border-white/10 bg-white/[.035] p-5">
          <h3 className="text-lg font-bold text-white">{t('Üyelik ve VIP erişimi', 'Membership and VIP access')}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            {t('Üye girişi, kayıt ve hesap erişimi ana sayfadaki üyelik alanından yönetilir. VIP sertifika erişimi ve VIP özellikleri, hesabın ve üyelik durumun doğrultusunda sunulur. Hesabını yalnızca Mehmet IPA’nın resmi web sitesi üzerinden kullan.', 'Member sign-in, registration, and account access are managed from the membership area. VIP certificate access and features depend on your account and membership status. Use your account only on the official Mehmet IPA website.')}
          </p>
        </article>
      </div>

      <section aria-labelledby="mi-seo-steps" className="mt-10">
        <h3 id="mi-seo-steps" className="text-xl font-bold text-white">{t('Mehmet IPA ile IPA imzalama adımları', 'Steps to sign an IPA with Mehmet IPA')}</h3>
        <ol className="mt-4 grid gap-3 sm:grid-cols-2">
          {steps.map((step, index) => (
            <li key={step[0]} className="flex gap-3 rounded-xl border border-white/10 bg-black/15 p-4">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-violet-400/15 text-sm font-bold text-violet-200">{index + 1}</span>
              <div>
                <h4 className="text-sm font-bold text-slate-100">{step[0]}</h4>
                <p className="mt-1 text-sm leading-6 text-slate-400">{step[1]}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="mi-seo-faq" className="mt-10">
        <h3 id="mi-seo-faq" className="text-xl font-bold text-white">{t('Mehmet IPA hakkında sık sorulan sorular', 'Frequently asked questions about Mehmet IPA')}</h3>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {questions.map((item) => (
            <article key={item[0]} className="rounded-xl border border-white/10 bg-white/[.025] p-4">
              <h4 className="text-sm font-bold text-slate-100">{item[0]}</h4>
              <p className="mt-2 text-sm leading-6 text-slate-400">{item[1]}</p>
            </article>
          ))}
        </div>
      </section>
    </section>
  )
}
