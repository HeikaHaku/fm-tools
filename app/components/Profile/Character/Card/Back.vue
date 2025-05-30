<template>
  <div
    class="w-full h-full rounded-lg overflow-hidden flex flex-col justify-center px-6 p-2 text-sm"
    :style="{
      background: cardColor.back?.subclass
        ? `linear-gradient(135deg, ${cardColor.back.color} 0%, ${cardColor.back.color} 40%, ${cardColor.back.subclass} 60%, ${cardColor.back.subclass} 50%)`
        : cardColor.back?.color || cardColor.front.color,
    }"
  >
    <!-- Content -->
    <div v-if="evolutionLine" class="text-xs mb-2">
      <strong>Line: </strong>
      <span class="text-wrap">
        {{ evolutionLine }}
      </span>
      <!-- Forms -->
    </div>

    <!-- Partners -->
    <div v-if="isMainCharacter(character)" class="text-xs mb-2">
      <strong>Partners: </strong>
      <span>
        {{
          character.partners.length
            ? character.partners
                .map(
                  (p) =>
                    `${p.name.first}${p.name.last ? ` ${p.name.last}` : ''}`,
                )
                .join(', ')
            : 'None'
        }}
      </span>
    </div>

    <!-- Classes -->
    <div class="text-xs">
      <strong>Class: </strong>
      <span>
        {{
          character.classes
            .map((cls) => (cls?.subclass ? cls?.subclass : cls!.class))
            .join(', ')
        }}
      </span>
    </div>
  </div>
</template>

<script lang="ts" setup>
  import { isMainCharacter } from '~~/shared/type-guards';

  const props = defineProps<{
    character: Character | Partner;
    cardColor: CardColors;
  }>();

  const evolutionLine = computed(() => {
    return (
      props.character.line &&
      Object.entries(props.character.line).reduce((ln, [level, forms]) => {
        if (!forms.length) return ln;
        const sep = level === 'Armor' ? '//' : '→';
        const list = forms.length > 1 ? `[${forms.join(', ')}]` : forms[0];
        return `${ln} ${ln ? sep : ''} ${list}`.trim();
      }, '')
    );
  });
</script>
