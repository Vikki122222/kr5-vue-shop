<template>
  <!-- Страница заявки содержит форму с v-model и собственной валидацией. -->
  <main class="vue-page">
    <section class="vue-order">
      <header class="vue-order__header">
        <p class="vue-order__eyebrow">AEGIS COSPLAY</p>
        <h1>Оформление заявки</h1>
        <p>
          Заполните форму, и мы подготовим заявку. Сейчас отправка имитируется,
          поэтому данные не передаются на внешний сервер.
        </p>
      </header>

      <!-- novalidate оставляет показ ошибок под контролем Vue, без браузерных popup. -->
      <form class="vue-order-form" novalidate @submit.prevent="handleSubmit">
        <!-- v-model связывает поле ввода с реактивным объектом formData. -->
        <div class="vue-field">
          <label for="order-name">Имя</label>
          <input
            id="order-name"
            v-model="formData.name"
            class="vue-field__control"
            :class="{ 'vue-field__control--error': submitted && errors.name }"
            type="text"
            placeholder="Введите имя"
            autocomplete="name"
            required
            :aria-invalid="submitted && Boolean(errors.name)"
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
            autocomplete="email"
            required
            :aria-invalid="submitted && Boolean(errors.email)"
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
            autocomplete="tel"
            required
            :aria-invalid="submitted && Boolean(errors.phone)"
          >
          <p v-if="submitted && errors.phone" class="vue-field__error">
            {{ errors.phone }}
          </p>
        </div>

        <!-- Пользователь выбирает тему обращения, как требует методичка. -->
        <div class="vue-field">
          <label for="order-topic">Тема заявки</label>
          <select
            id="order-topic"
            v-model="formData.topic"
            class="vue-field__control"
            :class="{ 'vue-field__control--error': submitted && errors.topic }"
            required
            :aria-invalid="submitted && Boolean(errors.topic)"
          >
            <option value="" disabled>Выберите тему заявки</option>
            <option value="Подбор косплей-образа">Подбор косплей-образа</option>
            <option value="Наличие и стоимость костюма">Наличие и стоимость костюма</option>
            <option value="Индивидуальный заказ">Индивидуальный заказ</option>
            <option value="Другой вопрос">Другой вопрос</option>
          </select>
          <p v-if="submitted && errors.topic" class="vue-field__error">
            {{ errors.topic }}
          </p>
        </div>

        <div class="vue-field vue-field--wide">
          <label for="order-comment">Комментарий</label>
          <textarea
            id="order-comment"
            v-model="formData.comment"
            class="vue-field__control"
            rows="4"
            placeholder="Уточните детали заказа или задайте вопрос"
          ></textarea>
        </div>

        <!-- Согласие обязательно: без установленного флажка форма не проходит проверку. -->
        <div class="vue-field vue-field--wide">
          <label class="vue-consent" for="order-consent">
            <input
              id="order-consent"
              v-model="formData.consent"
              type="checkbox"
            >
            <span>Согласен(на) на обработку персональных данных</span>
          </label>
          <p v-if="submitted && errors.consent" class="vue-field__error">
            {{ errors.consent }}
          </p>
        </div>

        <div class="vue-order-form__actions">
          <button class="vue-submit-button" type="submit">
            Подготовить заявку
          </button>
          <button
            class="vue-submit-button vue-submit-button--secondary"
            type="button"
            @click="resetForm"
          >
            Очистить форму
          </button>
        </div>

        <!-- Ошибки и успешный результат выводятся на странице, а не через alert(). -->
        <p
          v-if="formMessage"
          class="vue-form-message"
          aria-live="polite"
          role="status"
        >
          {{ formMessage }}
        </p>
      </form>
    </section>
  </main>
</template>

<script setup>
import { computed, reactive, ref } from 'vue'

// Начальные значения всех полей, включая тему заявки и согласие.
const initialFormData = {
  name: '',
  email: '',
  phone: '',
  topic: '',
  comment: '',
  consent: false
}

// reactive делает все поля объекта формы реактивными.
const formData = reactive({ ...initialFormData })
const submitted = ref(false)
const formMessage = ref('')

// computed проверяет каждое поле и возвращает сообщения об ошибках.
const errors = computed(() => {
  const result = {}

  if (formData.name.trim().length < 2) {
    result.name = 'Введите имя не короче 2 символов.'
  }

  // Проверяем базовый формат адреса электронной почты.
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailPattern.test(formData.email.trim())) {
    result.email = 'Введите корректный e-mail.'
  }

  // Проверяем допустимые символы и количество цифр в номере телефона.
  const phone = formData.phone.trim()
  const phoneDigits = phone.replace(/\D/g, '')
  const phonePattern = /^[0-9+\-()\s]+$/

  if (!phonePattern.test(phone) || phoneDigits.length < 10 || phoneDigits.length > 15) {
    result.phone = 'Введите телефон, содержащий от 10 до 15 цифр.'
  }

  if (!formData.topic) {
    result.topic = 'Выберите тему заявки.'
  }

  if (!formData.consent) {
    result.consent = 'Необходимо согласиться на обработку персональных данных.'
  }

  return result
})

// Форма корректна, когда computed не нашёл ни одной ошибки.
const isFormValid = computed(() => Object.keys(errors.value).length === 0)

// Обрабатываем отправку формы без перезагрузки страницы.
function handleSubmit() {
  submitted.value = true
  formMessage.value = ''

  if (!isFormValid.value) {
    formMessage.value = 'Проверьте поля формы и исправьте ошибки.'
    return
  }

  // Backend ещё не подключён, поэтому показываем результат имитации отправки.
  formMessage.value = 'Заявка успешно подготовлена. Спасибо за обращение!'

  // После успешной проверки очищаем поля формы.
  Object.assign(formData, initialFormData)
  submitted.value = false
}

// Кнопка очистки возвращает все поля и сообщения к начальному состоянию.
function resetForm() {
  Object.assign(formData, initialFormData)
  submitted.value = false
  formMessage.value = ''
}
</script>

<style scoped>
.vue-order {
  display: grid;
  gap: 22px;
}

.vue-order__header {
  display: grid;
  gap: 8px;
}

.vue-order__header h1,
.vue-order__header p {
  margin: 0;
}

.vue-order__eyebrow {
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.12em;
}

.vue-order-form {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
  padding: 24px;
  border: 1px solid #d1d5db;
  border-radius: 14px;
}

.vue-field {
  display: grid;
  align-content: start;
  gap: 7px;
  min-width: 0;
}

.vue-field--wide,
.vue-order-form__actions,
.vue-form-message {
  grid-column: 1 / -1;
}

.vue-field__control {
  width: 100%;
  min-width: 0;
  padding: 11px 12px;
  font: inherit;
  border: 1px solid #9ca3af;
  border-radius: 8px;
}

.vue-field__error {
  margin: 0;
  font-size: 14px;
}

.vue-consent {
  display: flex;
  align-items: flex-start;
  gap: 10px;
}

.vue-consent input {
  width: 18px;
  height: 18px;
  margin-top: 3px;
  flex: 0 0 auto;
}

.vue-order-form__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.vue-submit-button {
  padding: 11px 16px;
  font: inherit;
  border: 1px solid transparent;
  border-radius: 9px;
  cursor: pointer;
}

.vue-form-message {
  margin: 0;
  padding: 12px;
  border: 1px solid #bfdbfe;
  border-radius: 8px;
}

@media (max-width: 700px) {
  .vue-order-form {
    grid-template-columns: 1fr;
    padding: 18px;
  }

  .vue-field--wide,
  .vue-order-form__actions,
  .vue-form-message {
    grid-column: auto;
  }
}
</style>
