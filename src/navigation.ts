function setupMobileMenu() {
  const mobileMenu = document.getElementById("mobile-menu")
  if (!mobileMenu) return
  const links = mobileMenu.querySelectorAll(".mobile-link")
  links.forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.hidePopover()
    })
  })
}

function setupActiveSection() {
  const sections = document.querySelectorAll("main section[id]")
  const links = document.querySelectorAll(".nav-link, .mobile-link")

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return

        const activeHref = `#${entry.target.id}`
        links.forEach((link) => {
          if (link.getAttribute("href") === activeHref) {
            link.setAttribute("aria-current", "true")
          } else {
            link.removeAttribute("aria-current")
          }
        })
      })
    },
    { rootMargin: "-50% 0px -50% 0px" },
  )

  sections.forEach((section) => {
    observer.observe(section)
  })
}

setupActiveSection()
setupMobileMenu()
