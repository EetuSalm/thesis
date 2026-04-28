<script lang="ts">
  import { onMount } from 'svelte';
  import { getProductById, type Product } from '../api/api';
  import { cart } from '../store'; // Tuodaan globaali tila

  export let params: { id: string };

  let product: Product | null = null;
  let loading = true;

  onMount(async () => {
    product = await getProductById(params.id);
    loading = false;
  });

  // Funktio, joka lisää tuotteen koriin
  function addToCart() {
    if (product) {
      // cart.update hakee vanhan tilan (items) ja palauttaa uuden taulukon
      cart.update(items => [...items, product!]);
      alert(`${product.title} lisätty ostoskoriin!`);
    }
  }
</script>

<div style="padding: 0 2rem 2rem 2rem;">
  <a href="#/" style="text-decoration: none; color: #007bff;">&larr; Takaisin etusivulle</a>

  {#if loading}
    <p>Ladataan tuotteen tietoja...</p>
  {:else if product}
    <div style="display: flex; flex-wrap: wrap; gap: 2rem; margin-top: 2rem;">
      <img src={product.thumbnail} alt={product.title} style="max-width: 400px; width: 100%; border-radius: 8px; border: 1px solid #eee;" />
      
      <div style="max-width: 500px;">
        <h2 style="margin-top: 0;">{product.title}</h2>
        <p style="font-size: 1.5rem; font-weight: bold; color: #333;">{product.price} €</p>
        <p style="line-height: 1.6;">{product.description}</p>
        
        <button on:click={addToCart} style="padding: 0.75rem 1.5rem; background-color: #28a745; color: white; border: none; border-radius: 4px; font-size: 1rem; cursor: pointer; margin-top: 1rem;">
          Lisää ostoskoriin
        </button>
      </div>
    </div>
  {:else}
    <p>Tuotetta ei löytynyt.</p>
  {/if}
</div>