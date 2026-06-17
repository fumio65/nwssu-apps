const ANDROID_STEPS = [
  'Tap the Android APK button on any app card to download the file.',
  'Go to Settings → Security and enable "Install from unknown sources" (or "Install unknown apps").',
  'Open the downloaded .apk file from your notifications or file manager.',
  'Tap Install and wait for it to complete.',
  'Open the app and sign in with your credentials from the registrar.',
]

const IOS_STEPS = [
  'iOS requires AltStore — download it at altstore.io on your Mac or PC.',
  'Connect your iPhone via USB and trust the computer.',
  'Open AltStore on your computer and sign in with your Apple ID.',
  'Tap + in AltStore and select the downloaded .ipa file to sideload.',
  'Refresh the app via AltStore every 7 days to keep it active.',
]

export function InstallGuide() {
  return (
    <section className="py-16 px-6" style={{ background: '#0F3D38' }}>
      <div className="max-w-4xl mx-auto">

        <p className="text-xs font-semibold tracking-widest uppercase mb-3"
          style={{ color: 'rgba(255,255,255,0.35)' }}>
          Installation Guide
        </p>
        <h2 className="text-2xl font-bold text-white mb-10"
          style={{ fontFamily: "'DM Serif Display', serif" }}>
          How to install on your device
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          <Platform title="🤖 Android" steps={ANDROID_STEPS} />
          <Platform
            title="🍎 iOS (iPhone)"
            steps={IOS_STEPS}
            note="iOS support is limited due to Apple's sideloading restrictions. Android is recommended for the best experience."
          />
        </div>
      </div>
    </section>
  )
}

function Platform({ title, steps, note }) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-white mb-4">{title}</h3>
      <ol className="space-y-3">
        {steps.map((step, i) => (
          <li key={i} className="flex gap-3 text-sm leading-relaxed"
            style={{ color: 'rgba(255,255,255,0.6)' }}>
            <span className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold mt-0.5"
              style={{ background: 'rgba(255,255,255,0.08)', color: '#C8A84B' }}>
              {i + 1}
            </span>
            {step}
          </li>
        ))}
      </ol>
      {note && (
        <div className="mt-4 p-3 rounded-lg text-xs leading-relaxed"
          style={{ background: 'rgba(200,168,75,0.1)', borderLeft: '3px solid #C8A84B', color: 'rgba(255,255,255,0.5)' }}>
          {note}
        </div>
      )}
    </div>
  )
}
