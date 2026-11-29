<script lang="ts">
  import { onMount } from "svelte";
  import SiteFavicon from "./SiteFavicon.svelte";
  import { defaultBookmarks, type Bookmark } from "../data/bookmarks";
  import { exportBookmarks, parseBookmarks } from "../utils/bookmarks";

  const storageKey = "yukina-website-directory";
  let imported: Bookmark[] = [];
  let query = "";
  let selected: string[] = [];
  let expandedCategory = '';
  let message = "";

  function selectCategory(category: string) {
    selected = [category];
    expandedCategory = expandedCategory === category ? "" : category;
  }

  function organize(bookmarks: Bookmark[]) {
    const categories = new Map<string, Map<string, Bookmark[]>>();
    for (const bookmark of bookmarks) {
      const [category, ...folders] = bookmark.folders;
      const group = folders.join(" / ");
      const groups = categories.get(category) ?? new Map<string, Bookmark[]>();
      const entries = groups.get(group) ?? [];
      entries.push(bookmark);
      groups.set(group, entries);
      categories.set(category, groups);
    }
    return categories;
  }

  $: bookmarks = [...defaultBookmarks, ...imported];
  $: categories = organize(bookmarks);
  $: terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  $: matches = bookmarks.filter((bookmark) => {
    const [category, ...folders] = bookmark.folders;
    if (selected.length && category !== selected[0]) return false;
    if (selected.length > 1 && folders.join(" / ") !== selected[1]) return false;
    const searchable = [bookmark.title, bookmark.url, bookmark.description, ...bookmark.folders]
      .join(" ").toLowerCase();
    return terms.every((term) => searchable.includes(term));
  });
  $: results = organize(matches);

  onMount(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) imported = parseBookmarks(saved);
    } catch {
      message = "无法读取此浏览器中的书签记录。";
    }
  });

  async function importFile(event: Event) {
    const input = event.currentTarget as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    input.value = "";
    try {
      const entries = parseBookmarks(await file.text());
      if (!entries.length) {
        message = "未找到可导入的网页书签，请选择浏览器导出的 HTML 文件。";
        return;
      }

      const keyFor = (entry: Bookmark) => JSON.stringify([entry.folders, new URL(entry.url).href]);
      const keys = new Set([...defaultBookmarks, ...imported].map(keyFor));
      const added = entries.filter((entry) => {
        const key = keyFor(entry);
        if (keys.has(key)) return false;
        keys.add(key);
        return true;
      });

      if (!added.length) {
        message = "这些书签已经在导航中。";
        return;
      }
      imported = [...imported, ...added];
      selected = [];
      query = "";
      message = `已导入 ${added.length} 个书签。`;
      try {
        localStorage.setItem(storageKey, exportBookmarks(imported));
      } catch {
        message += " 浏览器无法保存本次导入，请在离开页面前导出。";
      }
    } catch {
      message = "无法读取书签文件。";
    }
  }

  function saveFile() {
    const url = URL.createObjectURL(new Blob([exportBookmarks(bookmarks)], { type: "text/html;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "website-bookmarks.html";
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
</script>

<div class="directory">
  <aside class="panel" aria-label="导航目录">
    <h2>导航目录</h2>
    <button class="filter" aria-pressed={selected.length === 0} onclick={() => (selected = [])}>全部网站</button>
    {#each [...categories] as [category, groups] (category)}
      <div class="category-filter">
        <button class="filter category-button" class:active={selected[0] === category}
          aria-expanded={expandedCategory === category}
          onclick={() => selectCategory(category)}>
          <span>{category}</span>
          <span aria-hidden="true">{expandedCategory === category ? "−" : "+"}</span>
        </button>
        {#if expandedCategory === category}
          <div class="subgroups">
            {#each [...groups.keys()].filter(Boolean) as group (group)}
              <button class="filter" aria-pressed={selected[0] === category && selected[1] === group}
                onclick={() => (selected = [category, group])}>{group}</button>
            {/each}
          </div>
        {/if}
      </div>
    {/each}
  </aside>

  <section class="results" aria-label="网站列表">
    <div class="panel toolbar">
      <label for="directory-query">搜索网站</label>
      <input id="directory-query" type="search" placeholder="输入名称、网址或分类" bind:value={query} />
      <div class="actions">
        <label class="import">
          <input type="file" accept=".html,.htm,text/html" aria-label="导入浏览器书签" onchange={importFile} />
          <span>导入书签</span>
        </label>
        <button type="button" onclick={saveFile}>导出全部书签</button>
      </div>
      <p class="status" role="status">{message || `共 ${matches.length} 个网站`}</p>
    </div>

    {#each [...results] as [category, groups] (category)}
      <section class="category">
        <h2>{category}</h2>
        {#each [...groups] as [group, entries] (group)}
          {#if group}<h3>{group}</h3>{/if}
          <div class="cards">
            {#each entries as bookmark}
              <a class="card" href={bookmark.url} target="_blank" rel="noopener noreferrer">
                <div class="card-title">
                  <SiteFavicon url={bookmark.url} title={bookmark.title} />
                  <strong>{bookmark.title}</strong>
                </div>
                {#if bookmark.description}<span>{bookmark.description}</span>{/if}
                <small>{new URL(bookmark.url).hostname}</small>
              </a>
            {/each}
          </div>
        {/each}
      </section>
    {:else}
      <p class="panel">没有匹配的网站。</p>
    {/each}
  </section>
</div>

<style>
  .directory { display: grid; gap: 1rem; padding-inline: 1rem; color: var(--text-color); }
  .panel, .card { background: var(--card-color); border-radius: 1rem; padding: 1rem; }
  aside { align-self: start; }
  h2 { font-size: 1.2rem; font-weight: 700; margin-bottom: .65rem; }
  h3 { font-weight: 600; margin-block: 1rem .55rem; }
  .category-button {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: .5rem;
    font-weight: 600;
  }
  .category-button.active { color: var(--primary-color); }
  .subgroups { padding-left: .8rem; }
  button, .import span { cursor: pointer; border-radius: .6rem; padding: .45rem .7rem; }
  .filter { display: block; width: 100%; text-align: left; overflow-wrap: anywhere; }
  .filter[aria-pressed="true"] { color: var(--primary-color); font-weight: 700; }
  .toolbar { display: grid; gap: .65rem; }
  .toolbar > label { font-weight: 600; }
  input[type="search"] { width: 100%; padding: .6rem .75rem; background: transparent; border: 1px solid; border-radius: .6rem; }
  .actions { display: flex; gap: .5rem; flex-wrap: wrap; }
  .actions button, .import span { border: 1px solid; display: inline-block; }
  .import { position: relative; }
  .import input { position: absolute; inset: 0; opacity: 0; width: 100%; cursor: pointer; }
  .import:focus-within span { outline: 2px solid var(--primary-color); outline-offset: 2px; }
  .status, small { opacity: .75; font-size: .875rem; }
  .results { min-width: 0; }
  .category { margin-top: 1.5rem; }
  .cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 14rem), 1fr)); gap: .75rem; }
  .card { display: flex; flex-direction: column; gap: .35rem; overflow-wrap: anywhere; border: 1px solid transparent; }
  .card:hover, .card:focus-visible { border-color: var(--primary-color); }
  .card-title {
    display: flex;
    align-items: center;
    gap: .65rem;
    margin-bottom: .2rem;
  }
  .card span { font-size: .9rem; }
  .card small { margin-top: auto; }
  @media (min-width: 768px) {
    .directory { grid-template-columns: 13rem minmax(0, 1fr); }
  }
</style>
