import { useState, useEffect } from 'react'

function App() {
  const [version, setVersion] = useState<string>('...')
  const [revision, setRevision] = useState<string>('')

  useEffect(() => {
    let cancelled = false

    const loadReleaseInfo = async () => {
      try {
        const repoResponse = await fetch('https://api.github.com/repos/ssjshields/archetype')
        if (!repoResponse.ok) throw new Error('Failed to load repository metadata')

        const repoData = await repoResponse.json() as { default_branch?: string }
        const defaultBranch = repoData.default_branch
        if (!defaultBranch) throw new Error('Default branch not found')

        const candidateUrls = [
          `https://raw.githubusercontent.com/ssjshields/archetype/${defaultBranch}/archetype-theme/info.xml`,
          `https://raw.githubusercontent.com/ssjshields/archetype/${defaultBranch}/info.xml`,
        ]

        let xml: string | null = null
        for (const url of candidateUrls) {
          const response = await fetch(url)
          if (response.ok) {
            xml = await response.text()
            break
          }
        }

        if (!xml) throw new Error('Could not locate info.xml')

        const versionMatch = xml.match(/<resource[^>]*version="([^"]+)"/)
        const revisionMatch = xml.match(/theme_revision="([^"]+)"/)

        if (!cancelled) {
          if (versionMatch) setVersion(versionMatch[1])
          if (revisionMatch) setRevision(revisionMatch[1])
        }
      } catch {
        if (!cancelled) setVersion('unknown')
      }
    }

    void loadReleaseInfo()

    return () => {
      cancelled = true
    }
  }, [])

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-text-light min-h-screen flex flex-col overflow-x-hidden selection:bg-primary selection:text-slate-900 font-display">
      <div className="layout-container flex h-full grow flex-col">
      <header className="flex items-center justify-end whitespace-nowrap border-b border-transparent bg-transparent px-6 lg:px-10 py-6">
        <nav className="flex items-center gap-6">
          <a className="text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-primary transition-colors text-sm font-medium" href="#installation">Installation</a>
          <a className="text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-primary transition-colors text-sm font-medium" href="#features">Features</a>
          <a className="text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-primary transition-colors text-sm font-medium" href="https://github.com/ssjshields/archetype">GitHub</a>
          <a className="text-sm font-bold text-primary hover:text-primary/80 transition-colors" href="https://discord.gg/rYg7ntqQRY">Discord</a>
        </nav>
      </header>

      <main className="flex-1 flex flex-col items-center w-full max-w-[1000px] mx-auto px-6 py-10 lg:py-16">
        <section className="w-full flex flex-col items-center text-center gap-6 mb-16">
          <div className="mb-4">
            <div className="size-24 rounded-2xl bg-gradient-to-br from-card-dark to-background-dark border border-border-dark flex items-center justify-center mx-auto shadow-sm overflow-hidden">
              <img src="/icon-192.png" alt="Archetype Logo" className="w-20 h-20 object-contain" />
            </div>
          </div>
          <h1 className="text-slate-900 dark:text-white text-4xl md:text-5xl font-black tracking-tight">
            Archetype
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-lg md:text-xl font-normal leading-relaxed max-w-[600px]">
            A custom user interface for the online video game PokeMMO.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-4 w-full justify-center">
            <a className="flex items-center justify-center rounded-lg h-12 px-8 bg-primary hover:bg-primary/90 text-background-dark text-base font-bold transition-colors w-full sm:w-auto" href="#installation">
              <span className="material-symbols-outlined mr-2 text-[20px]">download</span>
              <span>Download Theme</span>
            </a>
          </div>
          <div className="text-xs font-mono text-slate-500 mt-2">Latest Release: v{version}{revision && ` (rev ${revision})`}</div>
        </section>

        <section className="w-full mb-20" id="features">
          <h3 className="text-xl font-bold text-white mb-8 border-l-4 border-primary pl-4">Features</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex gap-4 p-5 rounded-lg border border-border-dark bg-card-dark/50 hover:bg-card-dark transition-colors">
              <div className="text-2xl pt-1">🌱</div>
              <div>
                <h4 className="text-white font-semibold mb-1">Lightweight</h4>
                <p className="text-slate-400 text-sm leading-relaxed">total interface overhaul; new animations and windows</p>
              </div>
            </div>
            <div className="flex gap-4 p-5 rounded-lg border border-border-dark bg-card-dark/50 hover:bg-card-dark transition-colors">
              <div className="text-2xl pt-1">✂️</div>
              <div>
                <h4 className="text-white font-semibold mb-1">Customizable</h4>
                <p className="text-slate-400 text-sm leading-relaxed">new icons (moveset, types, abilities, alpha, shiny, etc.)</p>
              </div>
            </div>
            <div className="flex gap-4 p-5 rounded-lg border border-border-dark bg-card-dark/50 hover:bg-card-dark transition-colors">
              <div className="text-2xl pt-1">🛠️</div>
              <div>
                <h4 className="text-white font-semibold mb-1">Utility Focused</h4>
                <p className="text-slate-400 text-sm leading-relaxed">modular framework that allows control of the color palette</p>
              </div>
            </div>
            <div className="flex gap-4 p-5 rounded-lg border border-border-dark bg-card-dark/50 hover:bg-card-dark transition-colors">
              <div className="text-2xl pt-1">📚</div>
              <div>
                <h4 className="text-white font-semibold mb-1">Well Documented</h4>
                <p className="text-slate-400 text-sm leading-relaxed">multi-language support (utilizes Noto Sans.)</p>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full mb-16" id="installation">
          <h3 className="text-xl font-bold text-white mb-8 border-l-4 border-primary pl-4">Installation</h3>
          <div className="bg-card-dark border border-border-dark rounded-xl p-6 md:p-8">
            <div className="flex flex-col md:flex-row gap-8 md:gap-12">
              <div className="flex-1">
                <ol className="relative border-l border-border-dark space-y-8 ml-3">
                  <li className="mb-10 ml-6">
                    <span className="absolute flex items-center justify-center w-8 h-8 rounded-full -left-4 ring-4 ring-card-dark bg-primary text-background-dark font-bold text-sm">
                      1
                    </span>
                    <p className="mb-4 text-base font-normal text-slate-400">Download the mod</p>
                  </li>
                  <li className="mb-10 ml-6">
                    <span className="absolute flex items-center justify-center w-8 h-8 rounded-full -left-4 ring-4 ring-card-dark bg-border-dark text-slate-400 font-bold text-sm">
                      2
                    </span>
                    <p className="text-base font-normal text-slate-400">Open the ZIP, open the 31226-beta folder, drag the archetype-* folders as desried into data\mods</p>
                  </li>
                  <li className="mb-10 ml-6">
                    <span className="absolute flex items-center justify-center w-8 h-8 rounded-full -left-4 ring-4 ring-card-dark bg-border-dark text-slate-400 font-bold text-sm">
                      3
                    </span>
                    <p className="text-base font-normal text-slate-400">Navigate to PokeMMO Mod Management</p>
                  </li>
                  <li className="mb-10 ml-6">
                    <span className="absolute flex items-center justify-center w-8 h-8 rounded-full -left-4 ring-4 ring-card-dark bg-border-dark text-slate-400 font-bold text-sm">
                      4
                    </span>
                    <p className="text-base font-normal text-slate-400">Select the Archetype Theme Mod</p>
                  </li>
                  <li className="mb-10 ml-6">
                    <span className="absolute flex items-center justify-center w-8 h-8 rounded-full -left-4 ring-4 ring-card-dark bg-border-dark text-slate-400 font-bold text-sm">
                      5
                    </span>
                    <p className="text-base font-normal text-slate-400">Select ONE of the FOUR available icon mods, if desried</p>
                  </li>
                  <li className="mb-10 ml-6">
                    <span className="absolute flex items-center justify-center w-8 h-8 rounded-full -left-4 ring-4 ring-card-dark bg-border-dark text-slate-400 font-bold text-sm">
                      6
                    </span>
                    <p className="text-base font-normal text-slate-400">Restart your client</p>
                  </li>
                  <li className="mb-10 ml-6">
                    <span className="absolute flex items-center justify-center w-8 h-8 rounded-full -left-4 ring-4 ring-card-dark bg-border-dark text-slate-400 font-bold text-sm">
                      7
                    </span>
                    <p className="text-base font-normal text-slate-400">Select Archetype Theme from the Settings -&gt; Interface menu, restart your client</p>
                  </li>
                  <li className="ml-6">
                    <span className="absolute flex items-center justify-center w-8 h-8 rounded-full -left-4 ring-4 ring-card-dark bg-border-dark text-slate-400 font-bold text-sm">
                      8
                    </span>
                    <p className="text-base font-normal text-slate-400">Enjoy</p>
                  </li>
                </ol>
              </div>
              <div className="w-full md:w-1/3 flex flex-col justify-center">
                <div className="bg-background-dark/50 rounded-lg p-6 border border-border-dark">
                  <h4 className="text-white font-bold mb-4 flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">web</span>
                    Customize the theme
                  </h4>
                  <p className="text-slate-400 text-sm mb-6">
                    Want to customize your theme? Use our web customizer to choose your own colors and configurations
                  </p>
                  <a className="block w-full text-center py-3 px-4 rounded bg-transparent border border-primary text-primary hover:bg-primary hover:text-background-dark transition-all font-semibold text-sm" href="https://archetype-installer.vercel.app/">
                    Launch Studio
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full flex flex-col items-center pt-8 border-t border-border-dark">
          <h3 className="text-lg font-semibold text-white mb-4">Need Help?</h3>
          <a className="group flex items-center gap-3 bg-[#5865F2] hover:bg-[#4752C4] text-white px-6 py-3 rounded-lg transition-all shadow-subtle hover:shadow-lg hover:-translate-y-0.5" href="https://discord.gg/rYg7ntqQRY">
            <span className="material-symbols-outlined text-[24px]">forum</span>
            <span className="font-bold">Join Discord Support</span>
          </a>
          <p className="text-slate-500 text-sm mt-4 text-center max-w-md">
            Join our community for troubleshooting, updates, and feature requests.
          </p>
        </section>
      </main>

      <footer className="border-t border-border-dark bg-background-dark py-8 px-6 text-center">
        <p className="text-slate-600 dark:text-slate-500 text-xs font-medium mb-2">© {new Date().getFullYear()} Archetype. Not affiliated with PokeMMO.</p>
        <div className="flex justify-center gap-4 text-xs text-slate-600 dark:text-slate-500">
          <a className="hover:text-primary transition-colors" href="https://github.com/ssjshields/archetype">GitHub</a>
        </div>
      </footer>
      </div>
    </div>
  )
}

export default App
