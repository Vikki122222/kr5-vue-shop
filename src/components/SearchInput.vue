<template>
  <!-- Универсальное поле поиска с поддержкой v-model. -->
  <div class="search-input">
    <label :for="inputId">{{ label }}</label>

    <input
      :id="inputId"
      v-model="model"
      class="search-input__control"
      type="search"
      :placeholder="placeholder"
      autocomplete="off"
    >
  </div>
</template>

<script setup>
// defineModel связывает значение дочернего поля с v-model родителя.
const model = defineModel({
  type: String,
  default: ''
})

// props позволяют менять подпись, id и подсказку при повторном использовании.
defineProps({
  inputId: {
    type: String,
    default: 'search-input'
  },
  label: {
    type: String,
    default: 'Поиск'
  },
  placeholder: {
    type: String,
    default: ''
  }
})
</script>

<style scoped>
.search-input {
  display: grid;
  gap: 7px;
}

.search-input__control {
  width: 100%;
  padding: 11px 12px;
  font: inherit;
  border: 1px solid #9ca3af;
  border-radius: 8px;
}
</style>
