<template>
  <v-container fluid class="w-full h-full">
    <div class="grid grid-cols-[1fr_auto_6fr] w-full h-full">
      <v-list
        class="gap-2"
        :selected="[active?._id || active?.name]"
        base-color="blue-lighten-2"
      >
        <v-list-item
          class="rounded-md! my-2"
          prepend-icon="mdi-plus"
          :disabled="
            Boolean(
              newFormulas.find((f) => f.name?.toLowerCase() === 'newformula'),
            )
          "
          @click="addNewFormula"
        >
          <span class="ml-2">Add New Formula</span>
        </v-list-item>
        <v-list-item
          v-for="formula in formulas"
          :key="formula._id"
          :value="formula._id"
          variant="tonal"
          class="rounded-md! my-2"
          @click="setActive(active?.name === formula.name ? null : formula)"
        >
          {{ formula.name }}
        </v-list-item>

        <v-list-item
          v-for="(formula, index) in newFormulas"
          :key="index"
          :value="formula.name"
          variant="tonal"
          class="rounded-md! my-2"
          @click="setActive(active?.name === formula.name ? null : formula)"
        >
          {{ formula.name }}
        </v-list-item>
      </v-list>

      <v-divider vertical class="mx-4" />

      <div class="flex flex-col justify-center align-center">
        <template v-if="active">
          <div v-if="message" class="w-full">
            <v-alert type="error" variant="tonal" class="w-full">
              <span>{{ message.data?.message }}</span>
            </v-alert>
          </div>
          <ClientOnly>
            <MonacoEditor
              lang="typescript"
              class="w-full h-[90%]"
              :options="{
                theme: 'vs-dark',
                fixedOverflowWidgets: true,
                wordWrap: 'on',
              }"
              v-model="editor"
              @load="onEditorMounted"
            />
          </ClientOnly>

          <div class="flex justify-evenly align-center mt-4 w-full">
            <v-dialog v-model="deleteDialog">
              <template #activator="{ props: dialogProps }">
                <v-btn
                  class="mt-4"
                  color="red-darken-1"
                  v-bind="dialogProps"
                  :loading="pending"
                >
                  Delete Formula
                </v-btn>
              </template>

              <v-card class="h-25 w-[400px] place-self-center pa-4">
                <v-card-title class="text-lg font-semibold">
                  Delete Formula &mdash; {{ active.name }}
                </v-card-title>
                <v-divider class="mb-2" />

                <v-card-subtitle class="text-sm text-wrap text-center">
                  Are you sure you want to delete the {{ active.name }} formula?
                  This action cannot be undone.
                </v-card-subtitle>

                <v-card-actions class="flex justify-between! w-full">
                  <v-btn color="error" @click="deleteDialog = false">
                    Cancel
                  </v-btn>
                  <v-btn color="secondary" @click="deleteActive">
                    Submit
                  </v-btn>
                </v-card-actions>
              </v-card>
            </v-dialog>

            <!-- TODO: Tooltip explaining why it can't be saved. -->
            <v-btn
              class="mt-4"
              color="primary"
              :disabled="!dirty || hasErrors || invalid"
              :loading="pending"
              @click="submit"
            >
              Save Changes
            </v-btn>
          </div>
        </template>
        <div v-else class="text-center text-h6 font-weight-medium">
          Select a formula to view or edit it.
        </div>
      </div>
    </div>
  </v-container>
</template>

<script lang="ts" setup>
  import type * as Monaco from 'monaco-editor';

  import { parse } from '@babel/parser';
  import { packages as Babel } from '@babel/standalone';
  import generate from '@babel/generator';
  import { formulaSchema } from '~~/shared/zod';

  const store = useEPCalcStore();

  const {
    data: formulas,
    pending: pending,
    error: _error,
    refresh,
  } = await store.fetchAllFormulas();

  // Importing from traverse normally fails for some reason, so we use Babel's standalone version
  const traverse = Babel.traverse.default;

  const newFormulas = ref<Partial<Formula>[]>([]);

  const active = ref<Partial<Formula> | null>(null);
  const editor = ref('');
  const hasErrors = ref(false);
  const originals = ref<{ [key: string]: string }>({});
  const message = ref<typeof _error.value>(undefined);
  const deleteDialog = ref(false);

  let monaco: typeof import('monaco-editor') | null = null;
  const marker = ref<Monaco.IDisposable>();

  function extractMetadata(code: string) {
    try {
      const ast = parse(code, {
        sourceType: 'module',
        plugins: ['typescript'],
      });

      const result: Partial<Formula> = {
        name: '',
        formula: '',
        testData: [],
        result: [],
      };

      traverse(ast, {
        FunctionDeclaration(path) {
          if (!result.name && path.node.id?.name) {
            result.name = path.node.id.name;
            // Clone and strip type annotations before generating code
            const clone = Babel.types.cloneNode(path.node, /* deep  */ true);
            if (clone.params) {
              for (const param of clone.params) {
                if (param.typeAnnotation) delete param.typeAnnotation;
                if (
                  param.type === 'AssignmentPattern' &&
                  param.left.type === 'Identifier' &&
                  param.left.typeAnnotation
                )
                  delete param.left.typeAnnotation;
              }
            }
            delete clone.trailingComments; // Strip trailing comments

            result.formula = generate(clone, {
              retainLines: true,
              comments: true,
              compact: false,
            }).code;
          }
        },
        VariableDeclarator(path) {
          const clone = Babel.types.cloneNode(path.node, /* deep  */ true);
          const name = clone.id.type === 'Identifier' ? clone.id.name : null;
          if (!name || !clone.init) return;

          // Clone and strip type annotations before generating code
          if (clone.id.type === 'Identifier' && clone.id.typeAnnotation)
            delete clone.id.typeAnnotation;

          try {
            // Only accept JSON-serializable values
            const val = JSON.parse(generate(clone.init).code);
            if (name === 'testData' && Array.isArray(val)) {
              result.testData = val;
            } else if (name === 'result') {
              result.result = val;
            }
          } catch {
            // Ignore errors in evaluation
          }
        },
      });

      return result;
    } catch (error) {
      console.error('Error extracting metadata:', error);
      return { error };
    }
  }

  function onEditorMounted(editor: Monaco.editor.IStandaloneCodeEditor) {
    if (import.meta.client) {
      const model = editor.getModel();
      if (!model) return;

      // Listen for diagnostics (errors/warnings) in the Monaco editor
      marker.value = monaco!.editor.onDidChangeMarkers(() => {
        const markers = monaco!.editor.getModelMarkers({
          resource: model.uri,
        });
        hasErrors.value = markers.some(
          (marker) => marker.severity === monaco!.MarkerSeverity.Error,
        );
      });
    }
  }

  onMounted(async () => {
    if (import.meta.client) {
      monaco = await import('monaco-editor');
    }
    refresh();
  });

  onBeforeUnmount(() => {
    if (marker.value) {
      marker.value.dispose();
      marker.value = undefined;
    }
  });

  watch(
    formulas,
    (newFormulas) => {
      if (!newFormulas || Object.keys(originals.value).length) return;
      originals.value = Object.fromEntries(
        newFormulas.map((f) => [f._id!, f.formula]),
      );
    },
    { immediate: true },
  );

  watchDebounced(
    () => editor.value,
    (newFormula) => {
      if (!newFormula || !active.value || hasErrors.value) return;

      const meta = extractMetadata(newFormula);

      if ('error' in meta) {
        console.error('Error extracting metadata:', meta.error);
        hasErrors.value = true;
        return;
      }

      const { name, formula, testData, result } = meta;

      let updated: Partial<Formula> | undefined = undefined;
      if (!active.value._id) {
        const index = newFormulas.value.findIndex(
          (f) => f.name === active.value!.name,
        );
        if (index !== -1) {
          newFormulas.value[index] = {
            ...newFormulas.value[index],
            ...(name ? { name } : {}),
            ...(formula ? { formula } : {}),
            ...(testData ? { testData } : {}),
            ...(result ? { result } : {}),
          };

          updated = newFormulas.value[index]!;
        }
      } else {
        const index =
          formulas.value?.findIndex((f) => f._id === active.value!._id) ?? -1;
        if (index !== -1) {
          // These aren't store values, but from a useFetch, so we can mutate them
          // temporarily to preserve modifications that haven't been uploaded yet.
          // The values will be reset next time the useFetch is refreshed.
          formulas.value![index] = {
            ...formulas.value![index],
            ...(name ? { name } : {}),
            ...(formula ? { formula } : {}),
            ...(testData ? { testData } : {}),
            ...(result ? { result } : {}),
          } as Formula;

          updated = formulas.value![index]!;
        }
      }

      if (!updated) return;

      active.value.name = updated.name || name || undefined;
      active.value.formula = updated.formula || formula || undefined;
      active.value.testData = updated.testData || testData || undefined;
      active.value.result = updated.result || result || undefined;
    },
    { debounce: 600, immediate: true },
  );

  const dirty = computed(() => {
    if (active.value && !active.value._id) return true;
    if (!active.value || !originals.value[active.value._id!]) return false;
    return active.value.formula !== originals.value[active.value._id!];
  });

  const invalid = computed(() => {
    if (!active.value || !active.value.formula) return true;
    // Lowercase 'newformula' check in case the user tries to get around the
    // block on saving a formula named 'NewFormula' by changing the case.
    // Must actually provide a proper name to save.
    if (!active.value.name || active.value.name.toLowerCase() === 'newformula')
      return true;
    return (
      (formulas.value?.filter((f) => f.name === active.value?.name).length ||
        0) +
        (newFormulas.value.filter((f) => f.name === active.value?.name)
          .length || 0) >
      1
    );
  });

  function setActive(formula: Partial<Formula> | null) {
    deleteDialog.value = false;
    if (formula === null) active.value = null;
    else {
      if (hasErrors.value) {
        console.warn('Cannot set active formula while there are errors.');
        return;
      }

      active.value = { ...formula };

      let content: string = '';

      if (formula.formula) {
        try {
          const params = getTypedParameterList(
            formula.formula,
            formula.testData ?? [],
          );
          const bodyStart = formula.formula?.indexOf('{') ?? -1;
          const body = bodyStart >= 0 ? formula.formula.slice(bodyStart) : '{}';
          const typedFunction = `function ${formula.name}(${params}) ${body}`;

          content = typedFunction;
          if (formula.testData) {
            content += `\n\n// Test Data \u2014 Used to validate the formula. At least one test case is required, and the result must be an array of the same length as the test data.\n`;
            content += `// The result must match the expected output for each test case.\n`;
            content += `// The test data should be an array of objects, where each object contains the parameters for the formula.\n`;
            content += `// The result should be an array of the expected results for each test case.\n`;
            content += `// Example:\n`;
            content += `// const testData = [{ param1: value1, param2: value2 }, ...];\n`;
            content += `// const result = [expectedResult1, expectedResult2, ...];\n\n`;

            content += `const testData = ${JSON.stringify(formula.testData, null, 2)};`;
          }
          if (formula.result)
            content += `\n\nconst result = ${JSON.stringify(formula.result, null, 2)};`;
        } catch {
          // Error already logged in getTypedParameterList
          // Just fall back to the original formula
          content = formula.formula;
        }
      }

      editor.value = content;
    }
  }

  function addNewFormula() {
    const newFormula: Partial<Formula> = {
      name: 'NewFormula',
      formula: `function NewFormula() {\n  // Your code here\n}\n\n`,
      testData: [],
      result: [],
    };
    newFormulas.value.push(newFormula);
    setActive(newFormula);
  }

  async function deleteActive() {
    if (deleteDialog.value) deleteDialog.value = false;
    if (!active.value) return;

    if (!active.value._id) {
      const index = newFormulas.value.indexOf(active.value);
      if (index === -1) return; // Not sure how you got here, as this shouldn't be possible
      newFormulas.value.splice(index, 1);
      active.value = null;
      return;
    }

    const { error } = await store.deleteFormula(active.value._id);
    if (error.value) {
      message.value = error.value;
      return;
    } else {
      message.value = undefined;
      active.value = null;
      await refresh();
    }
  }

  const formulaValidator = formulaSchema.extend({ _id: z.string() });

  async function submit() {
    if (!active.value) return;

    if (active.value._id) {
      const data = formulaValidator.safeParse(active.value);
      if (!data.success) {
        console.error('Invalid formula data:', data.error);
        return;
      }
      const { error } = await store.updateFormula(data.data);
      if (error.value) {
        message.value = error.value;
        return;
      } else message.value = undefined;
    } else {
      const data = formulaSchema.safeParse(active.value);
      if (!data.success) {
        console.error('Invalid formula data:', data.error);
        return;
      }
      const { error } = await store.addFormula(data.data);
      if (error.value) {
        message.value = error.value;
        return;
      } else message.value = undefined;
      newFormulas.value.splice(newFormulas.value.indexOf(active.value), 1);

      await refresh();
    }
  }
</script>
