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

setupMobileMenu()
