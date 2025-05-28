<template>
  <CHCard>
    <CHForm :ch-key="pKey">
      <template #footer-prepend>
        <div class="d-flex gap-8">
          <CHButtonConfirm
            v-if="form.id"
            @success="stack.pop"
            :deleteUrl="`rack/${form.id}`"
            button="Delete"
            button-color="error"
            button-variant="tonal"
          />
        </div>
      </template>
      <v-col cols="12" sm="6">
        <CHInputText
          label="Name"
          density="comfortable"
          v-model="form.name"
          required
        />
      </v-col>

      <v-col cols="12" sm="6">
        <CHInputText
          label="Prefix"
          density="comfortable"
          v-model="form.prefix"
        />
      </v-col>

      <!-- <v-col cols="12" sm="3">
        <CHInputText
          label="Capacity"
          density="comfortable"
          number
          hint="-1 = unlimited"
          v-model="defaultCapacity"
        ></CHInputText>
      </v-col>
      <v-col cols="12" sm="9">
        <CHInputSelect
          label="Status Accepted"
          density="comfortable"
          number
          v-model="defaultStatusAccepted"
          :options="orderItemStatusOptions"
          :return-object="false"
          multiple
        ></CHInputSelect>
      </v-col> -->
      <v-col cols="12">
        <Rack :rows="form.rackRows" :rack="form">
          <template #top>
            <CHButton class="mx-2 my-3" @click="handleAddRow" variant="tonal">
              New Row
            </CHButton>
          </template>
          <template #row="{ row, index }">
            <div class="d-flex gap-10 align-center h-100 pl-1 pr-4 py-2">
              <v-row class="" align="center" dense>
                <v-col cols="12" sm="3">
                  <CHInputText
                    label="Capacity"
                    density="comfortable"
                    number
                    hint="-1 = unlimited"
                    v-model="form.rackRows[index].capacity"
                  ></CHInputText>
                </v-col>
                <v-col cols="12" sm="9">
                  <CHInputSelect
                    label="Status Accepted"
                    density="comfortable"
                    number
                    v-model="form.rackRows[index].statusAccepted"
                    :options="orderItemStatusOptions"
                    :return-object="false"
                    multiple
                  ></CHInputSelect>
                </v-col>
              </v-row>
              <div class="d-flex align-center" style="margin-bottom: 22px">
                <CHButton
                  icon="material-symbols:delete-outline-rounded"
                  color="error"
                  variant="tonal"
                  @click="handleRemoveRow(index)"
                />
              </div>
            </div>
          </template>
        </Rack>
      </v-col>
    </CHForm>
  </CHCard>
</template>
<script setup lang="ts">
import type { RackDTO, RackRowDTO } from '@stealzone/shared';

const stack = useStackState();

const defaultCapacity = ref();
const defaultStatusAccepted = ref();

const pKey = 'rack';
const { form } = useForm<RackDTO>({
  url: pKey,
  key: pKey,
  defaultValue: { rackRows: [] },
  appearance: { header: { title: 'Rack' } },
});

const { orderItemStatusOptions } = useStatus();

const handleAddRow = () => {
  form.value.rackRows.push({
    capacity: -1,
    tempId: Date.now(),
  } as RackRowDTO & { tempId: number });
};

const handleRemoveRow = (index: number) => {
  form.value.rackRows.splice(index, 1);
};
</script>
