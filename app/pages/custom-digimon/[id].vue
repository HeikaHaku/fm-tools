<template>
  <!-- TODO: Error state -->
  <div v-if="digimon" class="h-full relative">
    <CustomDigiCarousel :digimon="digimon" />
    <div v-if="canEdit" class="fixed bottom-8 right-8 z-50">
      <ModalCustomDigimon mode="edit" :custom-digimon="digimon" />
    </div>
  </div>
</template>

<script lang="ts" setup>
  // import { Types } from 'mongoose';
  // import dedent from 'dedent';

  definePageMeta({
    name: 'Custom Digimon Viewer',
  });

  const route = useRoute();
  const { id } = route.params as { id: string };

  const { user } = useUserSession();

  const store = useCustomDigimonStore();

  const {
    data: digimon,
    error: _error,
    pending: _pending,
  } = await store.fetchOne(id);

  const canEdit = computed(() => {
    return (
      user.value &&
      (user.value.role !== 'Member' ||
        user.value.name === digimon.value?.creator)
    );
  });

  //   const digimon: CustomDigimon = {
  //     _id: id,
  //     custom: true,
  //     type: 'Digimon',
  //     creator: 'Haku',
  //     forms: runtimeTypes.ArmorLevel.filter((l) => l !== 'Egg').reduce(
  //       (acc, form) => {
  //         acc[form] = [
  //           {
  //             name: new Types.ObjectId().toString(),
  //             description: dedent`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed venenatis, purus vestibulum gravida tincidunt, diam orci semper neque, eu fermentum velit libero quis mauris. Vivamus sit amet elit tortor. Cras posuere augue a gravida dapibus. Aliquam diam eros, faucibus ac dapibus malesuada, imperdiet at turpis. Donec at rhoncus eros. Morbi aliquet ante sapien, in lobortis magna congue ac. Proin efficitur nec eros a commodo.

  // Suspendisse imperdiet quis nisl eu condimentum. Duis sed tincidunt mi. Phasellus at commodo enim. Maecenas iaculis, neque a mattis ullamcorper, sem velit feugiat leo, eget dignissim mauris ipsum non metus. Cras ut lacus id arcu rutrum tempus et interdum tellus. Maecenas cursus massa et leo facilisis pulvinar. Sed id iaculis elit. Vestibulum vel sapien quis ante placerat viverra. Integer id sollicitudin sapien. In ut leo eget massa cursus lobortis eget nec ligula. Suspendisse imperdiet rutrum ipsum vitae sollicitudin. Aenean et arcu congue, eleifend lectus vel, facilisis ante.

  // Ut in egestas metus. Phasellus eget ultricies mi. Sed mattis accumsan nisl at sagittis. Fusce a sollicitudin risus. Vestibulum tortor ex, suscipit vitae ante ut, pretium accumsan justo. Maecenas a lorem maximus, porttitor nulla non, semper nibh. Nulla ut arcu elit. Donec lacus purus, vestibulum quis massa auctor, pellentesque sagittis nulla. Sed mollis libero mollis, ornare lacus vitae, iaculis elit. Nam lacus dolor, dictum in congue id, tempus in turpis. Curabitur a massa eu mauris faucibus luctus. Mauris aliquam at nunc at luctus.

  // Nullam at tincidunt urna. Nunc diam massa, maximus eget commodo eget, placerat non neque. Fusce vestibulum, odio et tincidunt interdum, dolor dui sollicitudin diam, iaculis cursus turpis libero et urna. Nullam at laoreet nisl, a mattis neque. Aenean sit amet pellentesque purus, a pharetra sapien. Pellentesque elit tellus, facilisis ut porttitor a, lacinia a lacus. Suspendisse purus sem, suscipit eget lacinia id, venenatis quis turpis. Ut vitae lacus nunc.

  // Ut vitae varius ligula. Integer ultricies, diam non congue gravida, turpis ligula interdum ipsum, nec porta eros quam eleifend sem. Nulla molestie lectus sollicitudin mauris sodales, vitae auctor lectus aliquam. Aenean elit tellus, venenatis sit amet placerat et, imperdiet posuere arcu. Aenean posuere metus et diam gravida imperdiet et eu metus. Nam aliquet tempus lectus, et dignissim enim tristique quis. Sed ultrices efficitur purus, at congue lacus rutrum nec. Aliquam pulvinar enim sed sapien consequat dignissim. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed blandit posuere nisl ut pretium. Etiam vestibulum pretium ultrices. Nam vel lacinia diam. Nulla laoreet a est nec lobortis. Sed ornare arcu ut condimentum convallis.

  // Quisque a velit et velit blandit rhoncus et quis tortor. Interdum et malesuada fames ac ante ipsum primis in faucibus. Curabitur sit amet elit consectetur sapien accumsan cursus egestas at quam. Quisque id aliquam velit. Nunc vel tellus non ligula cursus dictum at eu orci. Donec blandit sem a mollis mattis. Aenean turpis odio, faucibus eget dui sit amet, auctor faucibus urna. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Pellentesque lacus arcu, iaculis eu rutrum a, commodo vitae mauris. In suscipit tortor eu metus semper, a interdum neque sodales. Donec consectetur sagittis ornare. In euismod eleifend lobortis. Nam molestie tempor magna non bibendum.

  // Nullam odio purus, placerat eget nulla sed, venenatis rutrum neque. Pellentesque dictum placerat nisi. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam commodo pretium odio at laoreet. Sed sollicitudin purus ac auctor elementum. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Integer interdum pulvinar odio vel feugiat. Praesent efficitur lobortis tempor. Cras nec quam purus.

  // Curabitur sed lorem mattis, aliquam neque nec, scelerisque mauris. Donec sed molestie augue, eget sollicitudin erat. Donec vel maximus nunc. Nulla volutpat ornare nibh, id dapibus augue vestibulum eu. Integer a justo eget est hendrerit ultrices. Ut non porttitor orci. Sed egestas massa sollicitudin quam ultrices, vel faucibus dolor ultrices. Vivamus porttitor, quam sit amet tempor convallis, diam arcu rhoncus arcu, eget lacinia arcu ex ac ex. Nunc vulputate ultricies tortor, eu rhoncus leo consequat sit amet. Vivamus vitae eros tellus. Sed ex velit, semper ut elit mattis, pellentesque vehicula erat. Etiam nec turpis interdum, pharetra arcu id, bibendum nibh. Aenean sit amet mauris orci. Maecenas sagittis, ex nec dapibus fringilla, massa dolor dapibus ipsum, porttitor rutrum sapien erat sit amet urna. Proin magna dolor, dapibus nec ipsum sit amet, suscipit placerat nibh. Nulla imperdiet arcu eget risus efficitur lobortis.

  // Aenean porttitor risus urna, id porta ligula aliquam non. Aliquam nec sapien elit. Aliquam feugiat, nunc quis pharetra euismod, nulla lorem semper dui, sit amet dignissim libero augue non lectus. Quisque placerat velit non facilisis pulvinar. Morbi luctus at est ut faucibus. Aliquam erat volutpat. Ut sit amet leo et sem egestas consequat. Proin eu augue tempus, vehicula lorem id, finibus sem. Ut hendrerit augue ultrices arcu vehicula, sed condimentum enim semper. Quisque dapibus tortor eu est ultrices, eu aliquam justo elementum. Etiam sapien nibh, vulputate id justo sit amet, finibus placerat eros. Praesent at tincidunt odio, a tempor massa. Suspendisse tortor ante, feugiat eu velit in, ultricies molestie nisi. Praesent in dignissim dolor. Vivamus lectus risus, ultrices non laoreet a, cursus et arcu.

  // Aliquam ac rhoncus nisi. Nam a imperdiet tortor, nec rhoncus leo. Proin ante felis, consectetur eget lectus et, egestas pharetra nisl. Proin sodales quam sed nunc semper dapibus. Praesent varius varius dolor nec elementum. Pellentesque gravida efficitur venenatis. Etiam interdum orci in aliquam porta. Ut varius ante massa, ut ornare lectus tincidunt sit amet. Morbi scelerisque, nunc tincidunt volutpat placerat, lacus ligula pharetra eros, non vulputate arcu mi eu metus. Curabitur tortor libero, aliquam ut mattis ac, scelerisque fermentum velit. Pellentesque non odio erat. Sed purus ligula, dignissim id ante a, dictum commodo elit. Proin vel mi velit. Cras lorem metus, fermentum eu risus mattis, imperdiet malesuada turpis. Nam finibus ut ligula at placerat. Proin sit amet lectus sed dolor lobortis tempor quis id nulla.`,
  //             attacks: [
  //               { name: 'Attack 1', description: 'Description of Attack 1' },
  //               { name: 'Attack 2', description: 'Description of Attack 2' },
  //             ],
  //             abilities: [
  //               { name: 'Ability 1', description: 'Description of Ability 1' },
  //               { name: 'Ability 2', description: 'Description of Ability 2' },
  //             ],
  //           },
  //         ];
  //         return acc;
  //       },
  //       {} as CustomDigimon['forms'],
  //     ),
  //   };
</script>
