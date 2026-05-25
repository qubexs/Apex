import { beforeEach, describe, expect, test } from "bun:test"

const src = await Bun.file(new URL("../public/apex-theme-preload.js", import.meta.url)).text()

const run = () => Function(src)()

beforeEach(() => {
  document.head.innerHTML = ""
  document.documentElement.removeAttribute("data-theme")
  document.documentElement.removeAttribute("data-color-scheme")
  localStorage.clear()
  Object.defineProperty(window, "matchMedia", {
    value: () =>
      ({
        matches: false,
      }) as MediaQueryList,
    configurable: true,
  })
})

describe("theme preload", () => {
  test("migrates legacy apex-1 to apex-2 before mount", () => {
    localStorage.setItem("Apex-theme-id", "apex-1")
    localStorage.setItem("Apex-theme-css-light", "--background-base:#fff;")
    localStorage.setItem("Apex-theme-css-dark", "--background-base:#000;")

    run()

    expect(document.documentElement.dataset.theme).toBe("apex-2")
    expect(document.documentElement.dataset.colorScheme).toBe("light")
    expect(localStorage.getItem("Apex-theme-id")).toBe("apex-2")
    expect(localStorage.getItem("Apex-theme-css-light")).toBeNull()
    expect(localStorage.getItem("Apex-theme-css-dark")).toBeNull()
    expect(document.getElementById("apex-theme-preload")).toBeNull()
  })

  test("keeps cached css for non-default themes", () => {
    localStorage.setItem("Apex-theme-id", "nightowl")
    localStorage.setItem("Apex-theme-css-light", "--background-base:#fff;")

    run()

    expect(document.documentElement.dataset.theme).toBe("nightowl")
    expect(document.getElementById("apex-theme-preload")?.textContent).toContain("--background-base:#fff;")
  })
})
