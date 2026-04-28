<script lang="ts">
  import { cart } from '../store';

  $: cartCount = $cart.length;
</script>

<header style="background-color: #f8f9fa; padding: 1rem 2rem; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #ddd; margin-bottom: 2rem;">
  <a href="#/" style="text-decoration: none; color: #333; font-size: 1.5rem; font-weight: bold;">
    Verkkokauppa Svelte
  </a>
  
  <div style="font-size: 1.2rem; background: #e9ecef; padding: 0.5rem 1rem; border-radius: 8px;">
    🛒 Ostoskori: <strong>{cartCount}</strong>
  </div>
</header>

