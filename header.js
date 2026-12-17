import { projects } from "./projects.js"

const allTags = [...new Set(["ALL", "UI/UX", "3D MODELING", "GRAPHIC DESIGN",...projects.flatMap(project => project.tags || [])])]

export function loadHeader({ showTitle = true, onFilterChange = null } = {}) {
  const params = new URLSearchParams(window.location.search)
  const activeTag = (params.get("tag") || "ALL").toUpperCase()
  const isBioPage = window.location.pathname.endsWith("bio.html")

  const headerHTML = `
    <header class="header">
      <nav id="project-filters" class="project-filters">
        ${allTags.map(tag => {
          const href = tag === "ALL" ? "index.html" : `index.html?tag=${encodeURIComponent(tag)}`
          const isActive = !isBioPage && tag.toUpperCase() === activeTag ? "active" : ""
          return `<a href="${href}" class="filter-button ${isActive}" data-tag="${tag}">${tag}</a>`
        }).join("")}
        <a href="bio.html" class="filter-button bio-link ${isBioPage ? "active" : ""}">BIO & CONTACTS</a>
      </nav>
      ${showTitle ? `<h2 class="title">JESSE WELLER</h2>` : ""}
    </header>
  `

  document.body.insertAdjacentHTML("afterbegin", headerHTML)

  // On index.html, intercept filter clicks (excluding BIO & CONTACTS)
  if (onFilterChange) {
    document.querySelectorAll(".filter-button[data-tag]").forEach(link => {
      link.addEventListener("click", (e) => {
        e.preventDefault()
        const selectedTag = link.dataset.tag

        document.querySelectorAll(".filter-button").forEach(btn => btn.classList.remove("active"))
        link.classList.add("active")

        const newUrl = selectedTag === "ALL" ? "index.html" : `index.html?tag=${encodeURIComponent(selectedTag)}`
        window.history.pushState({ tag: selectedTag }, "", newUrl)

        onFilterChange(selectedTag)
      })
    })
  }
}
