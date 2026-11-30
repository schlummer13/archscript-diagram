<script setup>
import { ref } from "vue";
import { ArchScriptDiagram } from "archscript-diagram/vue";

const code = ref(`project Shop
element service "Orders" as orders
element database "Orders DB" as db
relation orders -> db : stores
`);
</script>

<template>
  <textarea v-model="code" rows="8" cols="60" />
  <ArchScriptDiagram :code="code" :colors="true" height="auto" @select="(element) => console.log(element.name)" />
</template>
