<template>
  <div
    :class="[
      'c-event-content',
      {
        'is-absent': props.event?.isAbsent,
        'is-attend': props.event?.isAttended,
        'is-late': props.event?.isLate,
        'is-offday-switching': props.event?.type == 'Offday Switching',
        'is-annual-leave': props.event?.type == 'Annual Leave',
        'is-unpaid-leave': props.event?.type == 'Unpaid Leave',
      },
    ]"
  >
    <div class="body-2">{{ props.event?.staff?.name }}</div>
    <div class="caption" v-if="props.event?.isAttended">
      {{ $dayjs(props.event?.attendedAt).format('HH:mm') }}
    </div>
  </div>
</template>

<script setup>
const props = defineProps({ event: Object });
</script>

<style lang="scss" scoped>
.c-event-content {
  display: flex;
  align-items: center;
  height: 100%;
  background-color: white;
  border-radius: $xsallest-border-radius;
  padding: 1px 10px;
  gap: 6px;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
  width: 100%;
  align-items: center;
  justify-content: space-between;
  .body-2 {
    text-overflow: ellipsis;
    overflow: hidden;
  }
  .caption {
    margin-top: 2px;
  }

  .pending {
    background-color: $grey-dark-color;
  }
  .warning {
    background-color: $warning-dark-color;
  }
  .error {
    background-color: $error-dark-color;
  }
  .success {
    background-color: $success-dark-color;
  }
}
.is-late {
  background-color: $warning-color !important;
  color: $warning-dark-color !important;
  border: 1px solid $warning-dark-color !important;
  .body-2 {
    font-weight: 600 !important;
  }
}
.is-absent {
  background-color: $error-color;
  color: $error-dark-color;
  border: 1px solid $error-dark-color;
  .body-2 {
    font-weight: 600 !important;
  }
}
.is-attend {
  background-color: $success-color;
  color: $success-dark-color;
  border: 1px solid $success-dark-color;
  .body-2 {
    font-weight: 600 !important;
  }
}

.is-offday-switching {
  background-color: $primary-light-color;
  color: $primary-color;
  border: 1px solid $primary-color;
  .body-2 {
    font-weight: 600 !important;
  }
}
.is-annual-leave {
  background-color: $error-color;
  color: $error-dark-color;
  border: 1px solid $error-dark-color;
  .body-2 {
    font-weight: 600 !important;
  }
}
.is-unpaid-leave {
  background-color: $warning-color;
  color: $warning-dark-color;
  border: 1px solid $warning-dark-color;
  .body-2 {
    font-weight: 600 !important;
  }
}

.express-event {
  background-color: $primary-light-color;
  border-color: $primary-color;
  color: $primary-color;
}
</style>
