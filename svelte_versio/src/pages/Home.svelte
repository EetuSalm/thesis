<script lang="ts">
  import { onMount } from 'svelte';
  import { getProducts, type Product } from '../api/api';

  // Sveltessä tila (state) luodaan vain normaaleilla let-muuttujilla! (Ei useStatea)
  let products: Product[] = [];
  let loading = true;

  // onMount on Svelten vastine Reactin useEffectille
  onMount(async () => {
    products = await getProducts();
    loading = false;
  });
</script>

<div style="padding: 2rem;">
  <h1>Verkkokauppa (Svelte)</h1>
  
  {#if loading}
    <p>Ladataan tuotteita...</p>
  {:else}
    <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 1rem;">
      {#each products as product}
        <div style="border: 1px solid #ccc; padding: 1rem; border-radius: 8px;">
          <img src={product.thumbnail} alt={product.title} style="width: 100%; aspect-ratio: 1/1; object-fit: cover;" />
          <h3>{product.title}</h3>
          <p>{product.price} €</p>
          <a href="#/product/{product.id}">Katso tiedot</a>
        </div>
      {/each}
    </div>
  {/if}
</div>