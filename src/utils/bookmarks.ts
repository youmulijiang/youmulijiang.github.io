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

export function exportBookmarks(bookmarks: Bookmark[]): string {
  const escape = (value: string) =>
    value
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");

  function render(entries: Bookmark[], depth: number): string {
    const folders = new Map<string, Bookmark[]>();
    const lines = entries.flatMap((entry) => {
      const folder = entry.folders[depth];
      if (!folder)
        return [
          `<DT><A HREF="${escape(entry.url)}">${escape(entry.title)}</A>`,
        ];
      const group = folders.get(folder) ?? [];
      group.push(entry);
      folders.set(folder, group);
      return [];
    });
    for (const [folder, entries] of folders) {
      lines.push(`<DT><H3>${escape(folder)}</H3>`, render(entries, depth + 1));
    }
    return ["<DL><p>", ...lines, "</DL><p>"].join("\n");
  }

  return [
    "<!DOCTYPE NETSCAPE-Bookmark-file-1>",
    '<META HTTP-EQUIV="Content-Type" CONTENT="text/html; charset=UTF-8">',
    "<TITLE>Bookmarks</TITLE>",
    "<H1>Bookmarks</H1>",
    render(bookmarks, 0),
  ].join("\n");
}
