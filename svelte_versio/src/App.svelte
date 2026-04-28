<script lang="ts">
  import Router from "svelte-spa-router";
  import Home from "./pages/Home.svelte";
  import Product from "./pages/Product.svelte";
  import Header from "./components/Header.svelte";
  
  const routes = {
    "/": Home,
    "/product/:id": Product
  };
</script>

<Header />

<Router {routes} />

<style>
  :global(body) {
    margin: 0;
    font-family: Arial, sans-serif;
  }
</style>