<template>
  <div class="flex flex-col gap-4">
    <form class="flex-grow mt-4" @submit.prevent>
      <v-row dense>
        <v-col cols="12" md="6">
          <v-select
            :items="runtimeTypes.CharType"
            label="Character Type"
            outlined
            dense
            hint="Are you a human or a Digimon? Once chosen, you can't change it. So delete this character if you made a mistake."
            persistent-hint
            :disabled="Boolean(character.type)"
            v-model="character.type"
          />
        </v-col>
      </v-row>

      <template v-if="character.type">
        <v-row dense>
          <v-col cols="12" :sm="isHuman(character) ? 5 : 4">
            <v-text-field
              :label="isHuman(character) ? 'First Name' : 'Nickname'"
              outlined
              dense
              v-model="character.name.first"
            />
          </v-col>

          <template v-if="isHuman(character)">
            <v-col cols="12" sm="5">
              <v-text-field
                label="Last Name"
                outlined
                dense
                v-model="character.name.last"
              />
            </v-col>

            <v-col cols="12" sm="2">
              <v-number-input
                control-variant="hidden"
                label="Age"
                outlined
                dense
                v-model="character.age"
              />
            </v-col>
          </template>
          <template v-else>
            <v-col cols="12" sm="4">
              <v-select
                label="Current Form"
                :items="currentForms"
                hint="What form your digimon is in right now."
                persistent-hint
                outlined
                dense
                v-model="character.currentForm"
              />
            </v-col>

            <v-col cols="12" sm="4">
              <v-select
                label="Main Form"
                :items="mainForms"
                hint="What form your digimon is in most of the time."
                persistent-hint
                outlined
                dense
                v-model="character.mainForm"
              />
            </v-col>
          </template>
        </v-row>

        <v-row dense>
          <v-col
            cols="12"
            :sm="
              select.class && (select.class.subclasses?.length || 0) > 0 ? 4 : 6
            "
          >
            <v-select
              label="Class"
              :items="classOptions"
              :hint="
                select.class
                  ? select.class.description
                  : `What class is your ${character.type}?`
              "
              item-title="name"
              item-value="name"
              return-object
              persistent-hint
              outlined
              dense
              v-model="select.class"
              @update:model-value="(value) => addClass(value, 0)"
            />
          </v-col>
          <v-col
            v-if="select.class && (select.class.subclasses?.length || 0) > 0"
            cols="12"
            sm="4"
          >
            <v-select
              :items="select.class.subclasses"
              label="Subclass"
              :hint="
                select.subclass
                  ? select.subclass?.description
                  : `What subclass is your ${character.classes![0]!.class}?`
              "
              item-title="name"
              item-value="name"
              return-object
              persistent-hint
              outlined
              dense
              v-model="select.subclass"
              @update:model-value="(value) => addSubclass(value, 0)"
            />
          </v-col>
          <v-col
            cols="12"
            :sm="
              select.class && (select.class.subclasses?.length || 0) > 0 ? 4 : 6
            "
          >
            <v-combobox
              :items="runtimeTypes.Gender"
              label="Gender"
              outlined
              dense
              clearable
              hint="Select a gender or enter your own."
              persistent-hint
              v-model="character.gender"
            />
          </v-col>
        </v-row>

        <v-row dense>
          <template v-if="isHuman(character) && character.classes?.[0]">
            <v-col
              cols="12"
              :sm="
                select.second && (select.second.subclasses?.length || 0) > 0
                  ? 6
                  : 12
              "
            >
              <v-select
                :label="`Second Class${select.second ? '' : '?'}`"
                :items="classOptions"
                :hint="
                  select.second
                    ? select.second.description
                    : `You've had one, yes, but what about a Second Class?`
                "
                item-title="name"
                item-value="name"
                return-object
                persistent-hint
                outlined
                dense
                clearable
                v-model="select.second"
                @update:model-value="(value) => addClass(value, 1)"
                @click:clear="clearSubclass(1)"
              />
            </v-col>
            <v-col
              v-if="
                select.second && (select.second.subclasses?.length || 0) > 0
              "
              cols="12"
              sm="6"
            >
              <v-select
                :items="
                  select.second.subclasses?.filter(
                    (s) => s.name !== select.subclass?.name,
                  )
                "
                label="Second Subclass"
                :hint="
                  select.secondSubclass
                    ? select.secondSubclass.description
                    : 'I don\'t think they know about the Second Subclass, Pip.'
                "
                item-title="name"
                item-value="name"
                return-object
                persistent-hint
                outlined
                dense
                v-model="select.secondSubclass"
                @update:model-value="(value) => addSubclass(value, 1)"
              />
            </v-col>
          </template>
          <v-col v-else-if="isDigimon(character)" cols="12">
            <v-text-field
              label="Defining Marks"
              outlined
              dense
              hint="Does anything make your Digimon unique, appearance-wise?"
              persistent-hint
              v-model="character.defining"
            />
          </v-col>
        </v-row>

        <v-row dense>
          <v-col cols="12" sm="4">
            <v-textarea
              label="Personality"
              outlined
              rows="8"
              hint="What is your character like?"
              persistent-hint
              no-resize
              v-model="character.personality"
            />
          </v-col>

          <v-col cols="12" sm="4">
            <v-textarea
              label="Appearance"
              outlined
              rows="8"
              hint="What does your character look like? Can be an image link."
              persistent-hint
              no-resize
              v-model="character.appearance"
            />
          </v-col>

          <v-col cols="12" sm="4">
            <v-textarea
              label="History"
              outlined
              rows="8"
              hint="What has your character been through?"
              persistent-hint
              no-resize
              v-model="character.history"
            />
          </v-col>
        </v-row>

        <slot name="extra-fields" />
      </template>
    </form>

    <v-row dense class="w-full justify-between flex-shrink h-fit flex-grow-0">
      <v-col
        cols="12"
        :md="isMainCharacter(character) && edit ? 4 : edit ? 6 : 12"
        class="text-center justify-center place-self-center"
      >
        <ModalLineEditor v-if="character.type" v-model:character="character" />
      </v-col>
      <v-col
        v-if="isMainCharacter(character) || edit"
        cols="12"
        :md="!isMainCharacter(character) && edit ? 6 : 4"
        class="text-center"
      >
        <ModalPartner
          v-if="character.type && !edit && isMainCharacter(character)"
          :classes="classes"
          v-model:character="character"
        />

        <v-btn
          v-else-if="edit"
          prepend-icon="mdi-account-edit"
          rounded="1"
          :block="$vuetify.display.mdAndDown"
          @click="emit('submit')"
        >
          Update {{ isMainCharacter(character) ? 'Character' : 'Partner' }}
        </v-btn>
      </v-col>

      <v-col
        v-if="isMainCharacter(character)"
        cols="12"
        :md="4"
        class="text-center"
      >
        <ModalBBCode
          v-if="character.type"
          :character="character"
          :edit="edit"
        />
      </v-col>
    </v-row>

    <slot name="extra-actions" />
  </div>
</template>

<script lang="ts" setup>
  import { isHuman, isDigimon, isMainCharacter } from '~~/shared/type-guards';

  const character = defineModel<Character | Partner>('character', {
    required: true,
  });

  const props = withDefaults(
    defineProps<{
      classes: CharacterClass[];
      edit?: boolean;
    }>(),
    { edit: false },
  );

  const emit = defineEmits<{
    (e: 'submit'): void;
  }>();

  const classOptions = computed(() =>
    props.classes.filter((c) => c.type === character.value.type),
  );

  const mainForms = computed(
    () =>
      character.value.line &&
      Object.entries(character.value.line)
        .reduce((acc, [level, forms]) => {
          if (level === 'Egg') return acc;
          acc.push(...forms);
          return acc;
        }, [] as string[])
        // .sort()
        .filter(Boolean),
  );

  const currentForms = computed(() =>
    [
      'Egg',
      ...(character.value.line
        ? Object.entries(character.value.line).reduce((acc, [level, forms]) => {
            if (level === 'Egg') return acc;
            acc.push(...forms);
            return acc;
          }, [] as string[])
        : // .sort()
          []),
    ].filter(Boolean),
  );

  const select = ref<{
    class?: CharacterClass;
    subclass?: CharacterSubclass;
    second?: CharacterClass;
    secondSubclass?: CharacterSubclass;
  }>({
    class: props.classes.find(
      (c) => c.name === character.value.classes?.[0].class,
    ),
    second: props.classes.find(
      (c) => c.name === character.value.classes?.[1]?.class,
    ),
    subclass: props.classes
      .find((c) => c.name === character.value.classes?.[0].class)
      ?.subclasses?.find(
        (s) => s.name === character.value.classes?.[0]?.subclass,
      ),
    secondSubclass: props.classes
      .find((c) => c.name === character.value.classes?.[1]?.class)
      ?.subclasses?.find(
        (s) => s.name === character.value.classes?.[1]?.subclass,
      ),
  });

  function addClass(value: CharacterClass, index: number) {
    if (!character.value.classes)
      character.value.classes = [{ class: value.name }] as Character['classes'];
    else if (character.value.classes.length < index + 1)
      character.value.classes.push({
        class: value.name,
      } as Character['classes'][number]);
    else character.value.classes[index]!.class = value.name;
  }

  function addSubclass(value: CharacterSubclass, index: number) {
    if (
      !character.value.classes ||
      character.value.classes.length < index + 1 ||
      !character.value.classes[index]
    )
      return;
    if (index === 0 && character.value.classes?.[1]?.subclass === value.name) {
      character.value.classes[1].subclass = undefined;
      select.value.secondSubclass = undefined;
    }
    character.value.classes[index].subclass = value.name;
  }

  function clearSubclass(index: number) {
    if (
      !character.value.classes ||
      character.value.classes.length < index + 1 ||
      !character.value.classes[index] ||
      !character.value.classes[index].subclass
    )
      return;
    select.value[index === 1 ? 'secondSubclass' : 'subclass'] = undefined;
    character.value.classes[index].subclass = undefined;
  }
</script>
