<template>
  <div class="c-indicator-card">
    <div class="indicator">
      <div class="status status-error"></div>
      <div class="subtitle-1">Annual Leave</div>
    </div>
    <div class="indicator">
      <div class="status status-warning"></div>
      <div class="subtitle-1">Unpaid Leave</div>
    </div>
    <div class="indicator">
      <div class="status status-primary"></div>
      <div class="subtitle-1">Offday</div>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.c-indicator-card {
  display: flex;
  flex-direction: column;
  gap: 10px;
  background-color: white;
  border-radius: $primary-border-radius;
  padding: 24px 28px;
  .indicator {
    display: flex;
    align-items: center;
    gap: 20px;
    .status {
      width: 20px;
      height: 20px;
      border-radius: 150%;
    }
    .status-primary {
      background-color: $primary-color;
    }
    .status-warning {
      background-color: $warning-dark-color;
    }
    .status-error {
      background-color: $error-dark-color;
    }
  }
}
</style>
