<script lang="ts">
  export let url: string;
  export let title: string;

  let loaded = false;
  $: source = new URL("/favicon.ico", url).href;
  $: initial = Array.from(title.trim())[0]?.toLocaleUpperCase() ?? "?";

  function reveal(image: HTMLImageElement) {
    const show = () => (loaded = image.naturalWidth > 0);
    image.addEventListener("load", show);
    image.addEventListener("error", show);
    show();

    return {
      destroy() {
        image.removeEventListener("load", show);
        image.removeEventListener("error", show);
        loaded = false;
      },
    };
  }
</script>

<span class="favicon" aria-hidden="true">
  <span class:covered={loaded}>{initial}</span>
  {#key source}
    <img class:loaded src={source} alt="" width="20" height="20" loading="lazy"
      referrerpolicy="no-referrer" use:reveal />
  {/key}
</span>

<style>
  .favicon {
    position: relative;
    display: grid;
    place-items: center;
    flex: none;
    width: 2rem;
    height: 2rem;
    border-radius: .5rem;
    color: var(--primary-color);
    background: color-mix(in srgb, var(--primary-color) 12%, transparent);
    font-size: .95rem;
    font-weight: 700;
  }

  .covered {
    visibility: hidden;
  }

  img {
    position: absolute;
    inset: 0;
    margin: auto;
    object-fit: contain;
    opacity: 0;
  }

  img.loaded {
    opacity: 1;
  }
</style>
