const navigation = document.querySelector(".nav-links");
const header = document.querySelector(".site-header");

if (navigation && header) {
  const sections = Array.from(document.querySelectorAll("main > .section[id]"));
  const linksBySection = new Map(
    Array.from(navigation.querySelectorAll('a[href^="#"]')).map((link) => [
      link.getAttribute("href").slice(1),
      link,
    ]),
  );
  let updateScheduled = false;

  function updateCurrentSection() {
    updateScheduled = false;

    const activationLine = header.getBoundingClientRect().bottom + 144;
    let currentSection = sections[0];

    for (const section of sections) {
      if (section.getBoundingClientRect().top > activationLine) {
        break;
      }

      currentSection = section;
    }

    if (
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 1
    ) {
      currentSection = sections[sections.length - 1];
    }

    for (const link of linksBySection.values()) {
      link.removeAttribute("aria-current");
    }

    linksBySection.get(currentSection.id)?.setAttribute("aria-current", "location");
  }

  function scheduleCurrentSectionUpdate() {
    if (!updateScheduled) {
      updateScheduled = true;
      window.requestAnimationFrame(updateCurrentSection);
    }
  }

  window.addEventListener("scroll", scheduleCurrentSectionUpdate, { passive: true });
  window.addEventListener("resize", scheduleCurrentSectionUpdate);
  window.addEventListener("hashchange", scheduleCurrentSectionUpdate);
  window.addEventListener("load", scheduleCurrentSectionUpdate);
  updateCurrentSection();
}
