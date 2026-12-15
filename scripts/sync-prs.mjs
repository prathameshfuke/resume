// Pulls every public pull request by AUTHOR to repos he doesn't own, merged or still open (closed-unmerged
// ones are left out), into src/data/openSourcePRs.json. resumeData.js builds the Open Source section from it.
// Run by .github/workflows/sync-prs.yml every day; locally: GITHUB_TOKEN=$(gh auth token) node scripts/sync-prs.mjs
import { writeFileSync } from 'node:fs'

const AUTHOR = 'prathameshfuke'
const OUT = new URL('../src/data/openSourcePRs.json', import.meta.url)
const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'portfolio-pr-sync' }
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`

async function get(url) {
    const res = await fetch(url, { headers })
    if (!res.ok) throw new Error(`${res.status} ${url}\n${await res.text()}`)
    return res.json()
}

async function search(status) {
    const q = encodeURIComponent(`is:pr is:public is:${status} author:${AUTHOR} -user:${AUTHOR}`)
    const out = []
    for (let page = 1; ; page++) {
        const { items, total_count } = await get(`https://api.github.com/search/issues?q=${q}&per_page=100&page=${page}`)
        out.push(...items)
        if (out.length >= total_count || !items.length) break
    }
    return out.map((i) => ({
        repo: i.repository_url.replace('https://api.github.com/repos/', ''),
        number: i.number,
        title: i.title.trim(),
        url: i.html_url,
        status,
    }))
}

const prs = [...(await search('merged')), ...(await search('open'))]
    .sort((a, b) => a.repo.localeCompare(b.repo) || a.number - b.number)

// Sanity check: an empty answer is far likelier to be an API hiccup than every PR vanishing; keep the old file.
if (!prs.length) throw new Error('GitHub returned no pull requests; leaving the data file unchanged.')

// Repo descriptions give a subtitle to projects not described by hand in resumeData.js.
const repos = {}
for (const name of [...new Set(prs.map((p) => p.repo))]) {
    repos[name] = (await get(`https://api.github.com/repos/${name}`)).description ?? ''
}

writeFileSync(OUT, JSON.stringify({ repos, prs }, null, 2) + '\n')
console.log(`${prs.filter((p) => p.status === 'merged').length} merged, ${prs.filter((p) => p.status === 'open').length} open, ${Object.keys(repos).length} repos`)
