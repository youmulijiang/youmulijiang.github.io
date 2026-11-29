import type { Bookmark } from "../data/bookmarks";

export function parseBookmarks(html: string): Bookmark[] {
  const template = document.createElement("template");
  template.innerHTML = html;
  const root = template.content.querySelector("dl");
  if (!root) return [];

  return Array.from(root.querySelectorAll("a[href]")).flatMap((anchor) => {
    try {
      const url = new URL(anchor.getAttribute("href") ?? "");
      if (
        !["https:", "http:"].includes(url.protocol) ||
        url.username ||
        url.password
      )
        return [];

      const folders: string[] = [];
      let list = anchor.closest("dl");
      while (list && list !== root) {
        const heading =
          list.parentElement?.querySelector(":scope > h3") ??
          (list.previousElementSibling?.matches("dt, h3")
            ? (list.previousElementSibling.closest("h3") ??
              list.previousElementSibling.querySelector("h3"))
            : null);
        const name = heading?.textContent?.trim();
        if (name) folders.unshift(name);
        list = list.parentElement?.closest("dl") ?? null;
      }

      return [
        {
          title: anchor.textContent?.trim() || url.hostname,
          url: url.href,
          folders: folders.length ? folders : ["导入的书签"],
        },
      ];
    } catch {
      return [];
    }
  });
}
