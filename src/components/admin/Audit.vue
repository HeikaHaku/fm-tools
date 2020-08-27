<template>
  <v-container fluid fill-height class="pt-0">
    <v-row align="center" justify="center" class="px-4">
      <v-col cols="12">
        <v-text-field dense v-model="search" append-icon="mdi-magnify" label="Search" single-line hide-details></v-text-field>
      </v-col>
      <v-col cols="12">
        <v-data-table
          multi-sort
          :headers="headers"
          :items="audits"
          single-expand
          item-key="_id"
          :expanded.sync="expanded"
          show-expand
          :hide-default-footer="audits.length < 10"
          :search="search"
          :sort-by="['created']"
          :sort-desc="[true]"
        >
          <template v-slot:expanded-item="{ headers, item }">
            <td :colspan="headers.length" class="py-2 pl-10">Other Information — {{ item.other || '' }}</td>
          </template>
          <template v-slot:[`item.created`]="{ item }">
            <v-tooltip top color="black">
              <template v-slot:activator="{ on, attrs }">
                <span v-on="on" v-bind="attrs">{{ item.created }}</span>
              </template>
              <span>{{ new Date(item.created) }}</span>
            </v-tooltip>
          </template>
        </v-data-table>
      </v-col>
    </v-row>
  </v-container>
</template>

<script lang="ts">
import { Vue, Component } from 'vue-property-decorator';
import { FETCH_AUDITS } from '@/store/actions/admin';

@Component
export default class Admin extends Vue {
  audits = [];
  expanded = [];

  search = '';

  headers = [
    {
      text: 'Member',
      align: 'start',
      value: 'member',
    },
    {
      text: 'Action',
      value: 'action',
    },
    /*{
      text: 'Description',
      sortable: false,
      value: 'description',
    },*/
    {
      text: 'Time',
      value: 'created',
    },
    { text: '', value: 'data-table-expand' },
  ];

  mounted(): void {
    this.$store.dispatch(FETCH_AUDITS).then((data) => {
      this.audits = data.audits;
    });
  }
}
</script>
