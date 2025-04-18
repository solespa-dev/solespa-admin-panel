<template>
  <v-row no-gutters class="mb-4">
    <v-col cols="12" v-for="(item, i) in value">
      <div class="d-flex gap-10 align-center">
        <div class="d-flex gap-10 align-end w-100">
          <CHInputText
            v-model="value[i].quantity"
            label="Quantity"
            number
            required
            :rules="rules(item)"
          />
          <CHInputText
            v-model="value[i].price"
            label="Price (RM)"
            number
            required
            prefix="RM"
          />
        </div>
        <v-btn flat @click="handleRemove(i)" icon size="small">
          <v-icon color="error" size="24">mdi-minus-circle-outline</v-icon>
        </v-btn>
      </div>
    </v-col>
    <v-col cols="12">
      <CHButton
        class="w-100"
        style="width: 100%"
        text="Add Bundle Price"
        @click="handleAdd"
      />
    </v-col>
  </v-row>
</template>

<script lang="ts" setup>
const props = defineProps();
const value = defineModel<{ quantity: number | null; price: number }[]>({
  default: [],
});

const quantityErrorLib = ref<any>({});

const rules = (item: any) => [
  (v: number | null) =>
    quantityErrorLib.value[item.quantity ?? 0] == undefined ||
    'Quantity must be unique',
];

watch(
  value,
  () => {
    quantityErrorLib.value = Object.fromEntries(
      Object.entries(_countBy(value.value, x => x.quantity)).filter(
        x => x[1] > 1
      )
    );
  },
  { deep: true }
);

const handleAdd = () => {
  value.value = [...value.value, { price: 0, quantity: null }];
};

const handleRemove = (i: number) => {
  value.value.splice(i, 1);
};
</script>

<style lang="scss" scoped></style>
