<template>
  <!-- Страница заявки демонстрирует форму с v-model и проверкой данных. -->
  <main class="vue-page">
    <section class="vue-order">
      <header class="vue-order__header">
        <h1>Заявка на консультацию</h1>
        <p>
          Заполните форму. На следующем этапе эти данные можно будет
          отправлять в backend API.
        </p>
      </header>

      <form class="vue-order-form" @submit.prevent="handleSubmit">
        <div class="vue-field">
          <label for="order-name">Имя</label>
          <input
            id="order-name"
            v-model="formData.name"
            class="vue-field__control"
            :class="{ 'vue-field__control--error': submitted && errors.name }"
            type="text"
            placeholder="Введите имя"
          >
          <p v-if="submitted && errors.name" class="vue-field__error">
            {{ errors.name }}
          </p>
        </div>

        <div class="vue-field">
          <label for="order-email">E-mail</label>
          <input
            id="order-email"
            v-model="formData.email"
            class="vue-field__control"
            :class="{ 'vue-field__control--error': submitted && errors.email }"
            type="email"
            placeholder="example@mail.ru"
          >
          <p v-if="submitted && errors.email" class="vue-field__error">
            {{ errors.email }}
          </p>
        </div>

        <div class="vue-field">
          <label for="order-phone">Телефон</label>
          <input
            id="order-phone"
            v-model="formData.phone"
            class="vue-field__control"
            :class="{ 'vue-field__control--error': submitted && errors.phone }"
            type="tel"
            placeholder="+7 999 000-00-00"
          >
          <p v-if="submitted && errors.phone" class="vue-field__error">
            {{ errors.phone }}
          </p>
        </div>

        <div class="vue-field">
          <label for="order-comment">Комментарий</label>
          <textarea
            id="order-comment"
            v-model="formData.comment"
            class="vue-field__control"
            rows="4"
            placeholder="Кратко опишите задачу"
          ></textarea>
        </div>

        <div class="vue-order-form__actions">
          <button class="vue-submit-button" type="submit">
            Отправить заявку
          </button>
          <button
            class="vue-submit-button vue-submit-button--secondary"
            type="button"
            @click="resetForm"
          >
            Очистить
          </button>
        </div>

        <!-- Показываем результат проверки или успешной подготовки заявки. -->
        <p v-if="formMessage" class="vue-form-message" aria-live="polite">
          {{ formMessage }}
        </p>
      </form>
    </section>
  </main>
</template>

<script setup>
import { computed, reactive, ref } from 'vue'

// Начальные значения полей формы.
const initialFormData = {
  name: '',
  email: '',
  phone: '',
  comment: ''
}

// reactive делает поля объекта формы реактивными.
const formData = reactive({ ...initialFormData })
const submitted = ref(false)
const formMessage = ref('')

// computed формирует объект ошибок на основе введённых значений.
const errors = computed(() => {
  const result = {}

  if (formData.name.trim().length < 2) {
    result.name = 'Введите имя не короче 2 символов.'
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailPattern.test(formData.email.trim())) {
    result.email = 'Введите корректный e-mail.'
  }

  const phonePattern = /^[0-9+\-()\s]+$/
  if (formData.phone.trim().length < 6 || !phonePattern.test(formData.phone.trim())) {
    result.phone = 'Введите корректный номер телефона.'
  }

  return result
})

// Форма считается корректной, если объект ошибок пустой.
const isFormValid = computed(() => Object.keys(errors.value).length === 0)

function handleSubmit() {
  // После нажатия кнопки показываем ошибки, если они есть.
  submitted.value = true

  if (!isFormValid.value) {
    formMessage.value = 'Проверьте поля формы.'
    return
  }

  // Пока backend API не подключён: демонстрируем данные в консоли.
  console.table({ ...formData })
  formMessage.value = 'Заявка подготовлена. Данные выведены в консоль.'

  // Очищаем поля после успешной проверки, сохраняя сообщение пользователю.
  Object.assign(formData, initialFormData)
  submitted.value = false
}

function resetForm() {
  // Кнопка «Очистить» возвращает форме исходное состояние.
  Object.assign(formData, initialFormData)
  submitted.value = false
  formMessage.value = ''
}
</script>

<style scoped>
.vue-page {
  width: min(100% - 32px, 1100px);
  margin: 0 auto;
  padding: 32px 0;
}

.vue-order {
  display: grid;
  gap: 22px;
}

.vue-order__header h1,
.vue-order__header p {
  margin: 0;
}

.vue-order__header {
  display: grid;
  gap: 8px;
}

.vue-order-form {
  display: grid;
  gap: 16px;
  padding: 20px;
  background: #ffffff;
  border: 1px solid #d1d5db;
  border-radius: 12px;
}

.vue-field {
  display: grid;
  gap: 7px;
}

.vue-field__control {
  width: 100%;
  padding: 11px 12px;
  font: inherit;
  border: 1px solid #9ca3af;
  border-radius: 8px;
}

.vue-field__control--error {
  border-color: #b91c1c;
}

.vue-field__error {
  margin: 0;
  color: #b91c1c;
  font-size: 14px;
}

.vue-order-form__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.vue-submit-button {
  padding: 11px 15px;
  color: #ffffff;
  font: inherit;
  background: #2563eb;
  border: 0;
  border-radius: 8px;
  cursor: pointer;
}

.vue-submit-button--secondary {
  color: #1f2937;
  background: #e5e7eb;
}

.vue-form-message {
  margin: 0;
  padding: 12px;
  background: #eff6ff;
  border: 1px solid #bfdbfe;
  border-radius: 8px;
}
</style>
