<template>
  <div class="admin">
    <v-navigation-drawer v-model="drawer" absolute clipped>
      <v-list dense>
        <v-progress-circular indeterminate v-if="$store.getters.authStatus === 'loading'"></v-progress-circular>
        <v-list-item
          v-else
          link
          v-for="(i, index) in sortedList"
          @click="
            newFunc = false;
            formula = i.formula;
            formula = parseFunction;
            show_editor = true;
          "
          :key="index"
        >
          <v-list-item-content>
            <v-list-item-title>{{ i.name }}</v-list-item-title>
          </v-list-item-content>
          <v-list-item-action
            link
            @click="
              dialog = {
                show: true,
                formula: i.name,
              }
            "
          >
            <v-icon right color="red">mdi-delete</v-icon>
          </v-list-item-action>
        </v-list-item>
        <v-list-item
          link
          @click="
            show_editor = true;
            newFunc = true;
            formula = '';
          "
        >
          <v-list-item-action>
            <v-icon>mdi-plus</v-icon>
          </v-list-item-action>
          <v-list-item-content>
            <v-list-item-title>Add New Formula</v-list-item-title>
          </v-list-item-content>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>

    <v-main style="padding: 0px 0px 0px 256px; height: 100%;">
      <v-container style="background: #2d2d2d;" fluid fill-height v-if="show_editor">
        <v-progress-circular indeterminate v-if="$store.getters.authStatus === 'loading'"></v-progress-circular>
        <v-row v-else justify="center" style="height: 100%; position: relative;">
          <PrismEditor v-model="formula" class="formula-editor py-10" :highlight="highlighter" line-numbers></PrismEditor>
          <v-btn color="primary" @click="submit">{{ newFunc ? 'Add New Formula' : 'Update Formula' }}</v-btn>
        </v-row>
      </v-container>
    </v-main>

    <v-dialog v-model="dialog.show" width="400">
      <v-card>
        <v-card-title class="headline lighten-2" primary-title>
          Delete Formula
        </v-card-title>
        <v-card-text>
          Are you sure you want to delete this Formula? This cannot be undone.
        </v-card-text>
        <v-divider></v-divider>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="red" text @click="deleteFormula(dialog.formula)">
            Delete
          </v-btn>
          <v-btn
            text
            @click="
              dialog = {
                show: false,
                formula: null,
              }
            "
            >Cancel</v-btn
          >
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script lang="ts">
import { Vue, Component } from 'vue-property-decorator';
import { CREATE_FORMULA, UPDATE_FORMULA, FORMULA_REQUEST, DELETE_FORMULA } from '@/store/actions/formulas';

// import highlighting library (you can use any library you want just return html string)
//import { highlight, languages } from 'prismjs/components/prism-core';
//import 'prismjs/components/prism-core';
import { highlight, languages } from 'prismjs';
import 'prismjs/components/prism-clike';
import 'prismjs/components/prism-javascript';
import 'prismjs/components/prism-typescript';
import 'prismjs/themes/prism-tomorrow.css'; // import syntax highlighting styles

@Component
export default class EditFormulas extends Vue {
  drawer = null;
  formula = '';
  // name = '';
  formulas = [];
  show_editor = false;
  newFunc = false;
  dialog = {
    show: false,
    formula: '',
  };

  mounted(): void {
    //Implement
    this.$store.dispatch(FORMULA_REQUEST);
  }

  get loading(): boolean {
    return this.$store.getters.authStatus === 'loading' && !this.$store.getters.isAuthenticated;
  }

  highlighter(code: string): string {
    return highlight(code, languages.ts, 'typescript'); //returns html
  }

  get name(): string {
    const re = /function\s*([a-zA-Z_{1}][a-zA-Z0-9_]+)\(.*\).*/ms;
    const match = re.exec(this.formula);
    if (match) return match[1];
    return '';
  }

  submit(): void {
    if (this.newFunc) {
      this.$store.dispatch(CREATE_FORMULA, { formula: this.formula, name: this.name });
    } else {
      this.$store.dispatch(UPDATE_FORMULA, { formula: this.formula, name: this.name });
    }
  }

  deleteFormula(): void {
    this.$store.dispatch(DELETE_FORMULA, this.dialog.formula).then(() => {
      this.dialog = {
        show: false,
        formula: '',
      };
    });
  }

  get parseFunction(): string {
    return new Function('return ' + this.formula)().toString();
  }

  get sortedList(): unknown[] {
    return this.$store.getters.getSortedFormulas;
  }
}
</script>

<style lang="scss">
// required class
.formula-editor {
  // we dont use `language-` classes anymore so thats why we need to add background and text color manually
  background: #2d2d2d;
  color: #ccc;

  // you must provide font-family font-size line-height. Example:
  font-family: Fira code, Fira Mono, Consolas, Menlo, Courier, monospace;
  font-size: 14px;
  line-height: 1.5;
  padding: 5px;

  height: 90%;
}

.formula-editor-container {
  background: #2d2d2d;
  color: #ccc;
}

// optional class for removing the outline
.prism-editor__textarea:focus {
  outline: none;
}

.prism-editor__container {
  height: 100%;
}
</style>
