# Changelog

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

## [2.0.1-rc.0](https://github.com/HeikaHaku/fm-tools/compare/v2.0.0-rc.0...v2.0.1-rc.0) (2025-06-10)


### Bug Fixes

* Move async stuff into onMounted, make watch async and properly await async functions ([0c1783c](https://github.com/HeikaHaku/fm-tools/commit/0c1783c24b0bb28a00f2e35082ca28d127cfb606))
* **test:** Fix vitest config ([aa9ca28](https://github.com/HeikaHaku/fm-tools/commit/aa9ca28181424f0c997b7c563881a217afa7e629))

## [2.0.0-rc.0](https://github.com/HeikaHaku/fm-tools/compare/v2.0.0-beta.5...v2.0.0-rc.0) (2025-06-09)


### Features

* **admin:** Admin CP Initial empty page with route guard ([c9cb55c](https://github.com/HeikaHaku/fm-tools/commit/c9cb55cd44dd02685bb4a7712f8c9e919b383cf5))
* **admin:** Allow staff to adjust item quantities without minutiae ([737810e](https://github.com/HeikaHaku/fm-tools/commit/737810e5751083b4db04067b5d14b88a86547f2a))
* **admin:** Audit Viewer in Admin CP ([b7ab5ce](https://github.com/HeikaHaku/fm-tools/commit/b7ab5cea5ac8de86acad6c49ad6f78147dce8ee8))
* **admin:** Class and Subclass Management for Admin CP ([6c747aa](https://github.com/HeikaHaku/fm-tools/commit/6c747aa351846b666be4731f0438b263057f6568))
* **admin:** Config Setting Editor in Admin CP ([d53b158](https://github.com/HeikaHaku/fm-tools/commit/d53b15802b2bc048e3013f319b95433ba0c255c2))
* **admin:** Custom Digimon editor for Admin CP ([ffd4181](https://github.com/HeikaHaku/fm-tools/commit/ffd4181ac8be9e4ddc62b50f2100544d0191a637))
* **admin:** Initial Formulas Control Panel in Admin CP, with enhancements, better security, and typescript support which is stripped before sending to the back-end ([f21ceb6](https://github.com/HeikaHaku/fm-tools/commit/f21ceb689449bf7e561395134497461b4dc4f42d))
* **admin:** Power Level editor in Admin CP ([515e067](https://github.com/HeikaHaku/fm-tools/commit/515e067250d16fd4d2f444698193b4a066888435))
* **admin:** Refresh data on tab switch, making sure data is fresh ([b44c11a](https://github.com/HeikaHaku/fm-tools/commit/b44c11a6e7cccb3326be704f02a03881798444bd))
* **admin:** Shop Editor in Admin CP ([ccd7fb5](https://github.com/HeikaHaku/fm-tools/commit/ccd7fb55fb25313da87430db5cc660ed0f72cc39))
* **admin:** User and Character Editor for Admin CP ([b45da7e](https://github.com/HeikaHaku/fm-tools/commit/b45da7eccb954016831a4b66453597a1de70eb5f))
* **custom-digimon:** Split up Custom Digimon for easier reuse in admin cp ([fdfce74](https://github.com/HeikaHaku/fm-tools/commit/fdfce74b6b274dd8440096487bcd1ae4e1fe9844))


### Bug Fixes

* **admin:** Add try-catch blocks for error handling ([854771d](https://github.com/HeikaHaku/fm-tools/commit/854771dbbfac0f80ded6f45a770b5cf586f4ce97))
* **admin:** Allow word wrap in monaco for formulas ([9b4ae57](https://github.com/HeikaHaku/fm-tools/commit/9b4ae578e0124e501af07c92dcca2b561b99d535))
* **admin:** Dispose of monaco marker as requested by coderabbit ([a8a9e97](https://github.com/HeikaHaku/fm-tools/commit/a8a9e9702b7ac0ac567f10b243bbb522e3025b0d))
* **admin:** Don't show 404 errors in audits, table already handles that ([a4cba84](https://github.com/HeikaHaku/fm-tools/commit/a4cba84a119210c36662584edd8b06283a8f3d0a))
* **admin:** Fix capitalization of newFormula and add comment for CodeRabbit ([f6c11b4](https://github.com/HeikaHaku/fm-tools/commit/f6c11b4a6c7da72f3bad89d3c1803860b013a03e))
* **admin:** Hide Add Custom Digimon Button in Admin CP ([8bf0111](https://github.com/HeikaHaku/fm-tools/commit/8bf011132ca2a15fce6c7bff3cf42dbcc833db9c))
* **api:** Adjusted Shop endpoints ([56a5333](https://github.com/HeikaHaku/fm-tools/commit/56a53335622d53e6107a035f2e0d2f9f0bd5dac9))
* **api:** Allow sending more category than just name on creation, since category now allows more data ([f47165f](https://github.com/HeikaHaku/fm-tools/commit/f47165fda030bd35bda03111766a979b689325c5))
* **api:** Missed a few router params ([c7da31e](https://github.com/HeikaHaku/fm-tools/commit/c7da31e27a4ab92de9d33abff165cdb6d43516b3))
* **api:** Switch to getRouterParams(..., ..., { decode: true }) for route params instead of event.context.params.whatever ([cb62558](https://github.com/HeikaHaku/fm-tools/commit/cb625589e55a03baebeff3d348234088d925bbe3))
* **auth:** Fix role guard in nav ([fd7e176](https://github.com/HeikaHaku/fm-tools/commit/fd7e176d35ce6e9f314abdb7d5b11a767f9128c4))
* **auth:** Hide app bar login button on login page ([2044070](https://github.com/HeikaHaku/fm-tools/commit/2044070f642d34a7f16e3498da37e0da923edc92))
* **auth:** Invalid redirect in login for magic links ([3ea04a7](https://github.com/HeikaHaku/fm-tools/commit/3ea04a7c28cb50613c1dee39abc7cf5ac37e3128))
* **auth:** Redirect from login page when logged in ([05bc240](https://github.com/HeikaHaku/fm-tools/commit/05bc24033fc5bbb7ad6c9a470162534fdef21f06))
* CodeRabbit suggestions ([34eb5d4](https://github.com/HeikaHaku/fm-tools/commit/34eb5d49aab5897b5571c18d48f7af00357a6fec))
* **custom-digimon:** Close delete dialog after deletion ([217ff9f](https://github.com/HeikaHaku/fm-tools/commit/217ff9f037ec9005a2ddc6913c3a056a1c3697c5))
* **custom-digimon:** Fix output of custom digimon with empty forms ([7678e1b](https://github.com/HeikaHaku/fm-tools/commit/7678e1bc6ea2fefca3edcccf7099f4d331a01a00))
* **db:** Fix typescript inference ([863d08f](https://github.com/HeikaHaku/fm-tools/commit/863d08fe3c319d4bd453d367513c3a8a40145ee1))
* **db:** Remove unnecessary seed data for users ([4fbd684](https://github.com/HeikaHaku/fm-tools/commit/4fbd6845629a3a9b4b7f402a1e50fa4050cda416))
* **epcalc:** Add more disallowed identifiers ([1a54036](https://github.com/HeikaHaku/fm-tools/commit/1a54036c0435329117f1a5da1dbd40ee078868aa))
* **epcalc:** CodeRabbit suggestion ([fa9d6e3](https://github.com/HeikaHaku/fm-tools/commit/fa9d6e354b69b62e01cf29e589f487fad179128e))
* **epcalc:** Fix type inference bounding ([553ca72](https://github.com/HeikaHaku/fm-tools/commit/553ca72a34a8a86ca47a5601a4287b33a95cb3be))
* **epcalc:** Replace eval with JSON.parse for better safety ([8f7c88c](https://github.com/HeikaHaku/fm-tools/commit/8f7c88c6173fc5285b3e01acb7db38cd137231e9))
* **schema:** Fix image property in zod schemas to allow empty strings as valid values ([bd68047](https://github.com/HeikaHaku/fm-tools/commit/bd68047bcb858aaa5aa4d5afedaa76909d2cca70))
* **schema:** Use imageLink in other schemas ([e28ee65](https://github.com/HeikaHaku/fm-tools/commit/e28ee6501a599e5bf4a0f38e2725c4f80da932f4))
* **shop:** Fix switch width in shop ([e147127](https://github.com/HeikaHaku/fm-tools/commit/e147127da12625d11da1889a1653fcd8ca4c4d8f))


### Miscellaneous Chores

* release v2.0.0-beta.5 ([2f4e5cb](https://github.com/HeikaHaku/fm-tools/commit/2f4e5cb6e0f5b8de7e98f0f1f06ed613b7b712ad))

## [2.0.0-beta.5](https://github.com/HeikaHaku/fm-tools/compare/v2.0.0-beta.4...v2.0.0-beta.5) (2025-05-31)


### Features

* **admin:** Enable hidden data filtering ([b87530f](https://github.com/HeikaHaku/fm-tools/commit/b87530f8dadb6665c459f6a3e3056139431a7885))
* **stats:** Stats enhancements and consistency updates, and dedicated user list stat ([40d9e88](https://github.com/HeikaHaku/fm-tools/commit/40d9e883180f6e946dbae7429d9b54b73ec34d0a))
* **stats:** Stats page implemented ([cea0367](https://github.com/HeikaHaku/fm-tools/commit/cea0367110306b704b28d4db5b0041b1373df0ee))


### Bug Fixes

* **account:** Handle Profile loading better with SSR and data fetching ([6daac08](https://github.com/HeikaHaku/fm-tools/commit/6daac084f9ee7e672d3370ef9989a3e8486bcbd7))
* Fix tooltip props binding in BBCode Modal ([b44e245](https://github.com/HeikaHaku/fm-tools/commit/b44e2453cb606533343ad64493bfa06219a13576))

## [2.0.0-beta.4](https://github.com/HeikaHaku/fm-tools/compare/v2.0.0-beta.3...v2.0.0-beta.4) (2025-05-30)


### ⚠ BREAKING CHANGES

* **shop:** Add more Shop Properties

### Features

* **account:** Add endpoint for just changing avatar ([9b8d2ec](https://github.com/HeikaHaku/fm-tools/commit/9b8d2ecc4e878fcebed1183906c55c428a803b49))
* **account:** Edit Character Modal ([4005c7c](https://github.com/HeikaHaku/fm-tools/commit/4005c7ca7b06a6024414d1a31c6bb163f616cd6b))
* **account:** Hook up Change Avatar, Change Email, and Delete Account modals ([895462c](https://github.com/HeikaHaku/fm-tools/commit/895462c10120aad1da7c19372bef2a149764bb6e))
* **account:** Look Closer Profile Card Modal ([347dba8](https://github.com/HeikaHaku/fm-tools/commit/347dba8bf798a319b0a6a6d44e04174e81ed596d))
* **account:** Redirect alias routes to profile page or login page ([09f261d](https://github.com/HeikaHaku/fm-tools/commit/09f261d23125520814e5ee2e240f5782c62af01f))
* Character Modal controlled now, closes on finish ([99e04a3](https://github.com/HeikaHaku/fm-tools/commit/99e04a3948f85b1bd970586df63550e5e1dfffb3))
* Clear Sell Cart if not logged in ([5bb7ce0](https://github.com/HeikaHaku/fm-tools/commit/5bb7ce02677cab94010751df5b628c2775d7b48a))
* Commented out for now, but data dump script scaffolding ([9e969ee](https://github.com/HeikaHaku/fm-tools/commit/9e969eeee5f79d8d08e240b59e2e1ba71b780e8d))
* **config:** Config endpoints and store ([b9ee5cb](https://github.com/HeikaHaku/fm-tools/commit/b9ee5cb1c0449ab286c3bc4dd49145cfd7ef1cce))
* **db:** Hook up Zod to back-end and minor fixes ([0f234f1](https://github.com/HeikaHaku/fm-tools/commit/0f234f1533520f1f88b5ba46605cbda0737a9314))
* **db:** Implement User Seeding for testing ([aa53d68](https://github.com/HeikaHaku/fm-tools/commit/aa53d68e0271f4da767bb564a438431ae98e066b))
* Magic Link landing page ([41c7718](https://github.com/HeikaHaku/fm-tools/commit/41c77182891a733dc2137e3df14f49e2b0d0d492))
* Migrate other data models to json ([8b09506](https://github.com/HeikaHaku/fm-tools/commit/8b09506fad33ce47fd07c5e374713990c55cf82d))
* Move Config to json and allow setting default values for other models ([b8f3405](https://github.com/HeikaHaku/fm-tools/commit/b8f340547eb24cd187c08aae09dbf236be3a0fb2))
* Profile Enhancements ([43594c8](https://github.com/HeikaHaku/fm-tools/commit/43594c80cb8443d661afe1e3418f6fd1f7412ee9))
* **profile:** Custom Digimon Tab on profile, basic layout ([101973a](https://github.com/HeikaHaku/fm-tools/commit/101973a42e529a87bf43b42462a13711cc960d29))
* **profile:** Overview tab on profile, basic layout ([2e4658b](https://github.com/HeikaHaku/fm-tools/commit/2e4658b6538edfa05cf1d60226e653bdc889d43f))
* Role Emblem for displaying Roles ([a1fe30d](https://github.com/HeikaHaku/fm-tools/commit/a1fe30d7f3e05b0c42decfec349281a92bfc2dfd))
* **zod:** Add avatar helper ([38a8b36](https://github.com/HeikaHaku/fm-tools/commit/38a8b36349e4f92a52da8ecb49fd3e42bc36f2b1))


### Bug Fixes

* **account:** Fix Card Modal layout spacing ([a215932](https://github.com/HeikaHaku/fm-tools/commit/a215932f824df6d054cdcf7d2a599e0291e4a820))
* Add default export to dump script so it doesn't error out before implementation ([90b531a](https://github.com/HeikaHaku/fm-tools/commit/90b531a72ecb7a2ba41cf1080a2d5cb4ef78a8a4))
* Assign defineModel to variable, per new Vue requirements ([584c500](https://github.com/HeikaHaku/fm-tools/commit/584c500891a5e5b0e2509ed686020fe6702ea0fe))
* **auth:** Fix Magic Link Store Helper ([448f8c0](https://github.com/HeikaHaku/fm-tools/commit/448f8c0f8177794be762e66739f3947369362c18))
* **backend:** Fix name or id check on db calls ([4c435f5](https://github.com/HeikaHaku/fm-tools/commit/4c435f5b46306b34198d0517d728130d296f1b84))
* **custom-digimon:** Fetch after editing custom digimon, to update cache and other components that render custom digimon ([c1b9ebf](https://github.com/HeikaHaku/fm-tools/commit/c1b9ebf39d004d41ba30dbe49137a251806c90e3))
* **custom-digimon:** Fix rendering and layout of custom digimon in profile ([d9b3a95](https://github.com/HeikaHaku/fm-tools/commit/d9b3a9501d70fe844380c3bddc05a458080230c7))
* **custom-digimon:** Properly guard editing for custom digimon. ([842db2f](https://github.com/HeikaHaku/fm-tools/commit/842db2f4dc91c360db6cb26671cbec54422120c8))
* **db:** Add Age to Character Mongoose Schema ([8bbf13e](https://github.com/HeikaHaku/fm-tools/commit/8bbf13e80f07b2ba4b05e4f69f5751318b486dc2))
* **db:** Add missing Custom Digimon Property to model ([7e6dd47](https://github.com/HeikaHaku/fm-tools/commit/7e6dd47fb692f773df25dafa45fddca6c0696d6a))
* **db:** Allow partial data for user update route ([4d1da82](https://github.com/HeikaHaku/fm-tools/commit/4d1da8214cec04005ffad9ed2f66390198abeb37))
* **db:** Clean up fetch user and strip email if not 'me' or staff ([3f3197c](https://github.com/HeikaHaku/fm-tools/commit/3f3197c42ca99328215587fe1b6bd0f2d47aeb28))
* **db:** Don't crash the site on user not existing, handle gracefully. ([3d9c972](https://github.com/HeikaHaku/fm-tools/commit/3d9c972298f198e37ab8b5b08c01593ff7d8074d))
* **db:** Fix character update endpoint ([0255699](https://github.com/HeikaHaku/fm-tools/commit/02556998c62d9e71e46b754d3aafeedc41b97159))
* **db:** Fix Custom Digimon Creation Endpoint ([a042104](https://github.com/HeikaHaku/fm-tools/commit/a04210448555c73f228ddd6b5265eed920f3c15f))
* **db:** Make emails unique ([8b15dcb](https://github.com/HeikaHaku/fm-tools/commit/8b15dcbe6b42129e1f692bf60e7c3946d81eaba8))
* Fix EPCalc Removing All Forms Bug. ([798a20a](https://github.com/HeikaHaku/fm-tools/commit/798a20a59077d1b2d328368b368e230786f9c43a))
* Fix link in user menu dropdown ([925de07](https://github.com/HeikaHaku/fm-tools/commit/925de07b316e6bd3d726625a2b4177dd410bf0a7))
* Index page "root" element ([b0076a7](https://github.com/HeikaHaku/fm-tools/commit/b0076a72854743fddf981cce1a25ca4e175cbab9))
* **shop:** Fix shop components after rename from inventory to categories ([e0f644b](https://github.com/HeikaHaku/fm-tools/commit/e0f644b7958c15ed28021daf7e5f86459ca5eeb2))
* **shop:** Fixed cart logic for buy and sell ([0253db9](https://github.com/HeikaHaku/fm-tools/commit/0253db99b75ff5ba3d1ddd0cb47db39db10c47ea))
* **shop:** Hydration issue with carts ([4fb0cc1](https://github.com/HeikaHaku/fm-tools/commit/4fb0cc129bbdae545d81c0e5703c2124285b9b09))
* Zod type workaround for backend ([5b2b179](https://github.com/HeikaHaku/fm-tools/commit/5b2b179c8b61a45c21a857c9c6b68323dc438fff))


### type

* **shop:** Add more Shop Properties ([60dae51](https://github.com/HeikaHaku/fm-tools/commit/60dae513579bac9a30a6fa1981b6f4caf3a662a5))

## [2.0.0-beta.3](https://github.com/HeikaHaku/fm-tools/compare/v2.0.0-beta.2...v2.0.0-beta.3) (2025-05-21)


### Features

* Add Monaco Editor to replace Prismjs ([550b46b](https://github.com/HeikaHaku/fm-tools/commit/550b46b4da6af7cef30cc521fdb6d8e46e6f3c22))
* Adjust seed functions for extra defense ([8ff4a29](https://github.com/HeikaHaku/fm-tools/commit/8ff4a29592f837833ed8465e1a7d9b1ae2c27eda))
* Allow change email requests and verification, hook up mailer ([977b7cd](https://github.com/HeikaHaku/fm-tools/commit/977b7cdf28fba661a572f3f8895d282bf5b8dd68))
* Implement Shop Seed function ([8624197](https://github.com/HeikaHaku/fm-tools/commit/8624197b23189a1d842758eeca16077d8c0863d5))
* **shop:** Reimplemented Shop in Nuxt with enhancements ([e1f1a98](https://github.com/HeikaHaku/fm-tools/commit/e1f1a98e4b9174425b63fae869e3afb59d92c43f))


### Bug Fixes

* Fix shop seed data. ([6e929d7](https://github.com/HeikaHaku/fm-tools/commit/6e929d7fda22982ae2f9d7e75777dcfd2e16ca9c))
* Shop schema pre-save check for category name uniqueness and item uniqueness. ([3b21f4e](https://github.com/HeikaHaku/fm-tools/commit/3b21f4e0207009c4abf9875b72fdcb794fc874fa))
* Typeguard fixes ([553d5ff](https://github.com/HeikaHaku/fm-tools/commit/553d5ff2123608ba98e53eaadbb2fc556de054c5))
* Typo in shops.json ([946217f](https://github.com/HeikaHaku/fm-tools/commit/946217faefd4823b4037a6c11f99bfc68a565d7a))
* Typos in shop data ([5548128](https://github.com/HeikaHaku/fm-tools/commit/554812834f9758e0a6ac180de53ba9d34381504a))

## [2.0.0-beta.2](https://github.com/HeikaHaku/fm-tools/compare/v2.0.0-beta.1...v2.0.0-beta.2) (2025-05-06)


### Features

* Add note about form usage. ([cc8ad97](https://github.com/HeikaHaku/fm-tools/commit/cc8ad97519583db97c13640e60fa039cc12f3c27))
* Add/Edit Attack/Ability dialogs for modal ([38d1e4d](https://github.com/HeikaHaku/fm-tools/commit/38d1e4d1aad33fcc53444baf9b8116738a56abb7))
* Custom Digimon Creator Form ([e29feb5](https://github.com/HeikaHaku/fm-tools/commit/e29feb5ef21d3c04c176fa73e54705e3e9994fb7))
* Custom Digimon Gallery ([fb50cc5](https://github.com/HeikaHaku/fm-tools/commit/fb50cc5a55f877ca1b68513522c586f244a263f5))
* Don't cache custom digimon. ([bacc766](https://github.com/HeikaHaku/fm-tools/commit/bacc76684e1dc232bd13095be6f1b0b23db7b861))
* Emit close event on Custom Digimon Modal ([0348e1f](https://github.com/HeikaHaku/fm-tools/commit/0348e1f16ad00471d3173b5e46ad6dcb9b5fe8f3))
* Expandable Button component ([f133e4c](https://github.com/HeikaHaku/fm-tools/commit/f133e4cbaddddf58f10853a762910c4180f45ef9))
* Fallback for Custom Digimon Form Modal ([8cf4182](https://github.com/HeikaHaku/fm-tools/commit/8cf4182b832e9bd4fc8db5cf0aaa630e3ead2d2e))
* Finalize Custom Digimon prototype builder with edit mode and bbcode output on save. Todo: Hook up api ([176323c](https://github.com/HeikaHaku/fm-tools/commit/176323c8a75218032e42969af07f508275e7651f))
* Hook up BBCode for Custom Digimon. ([3ed6c95](https://github.com/HeikaHaku/fm-tools/commit/3ed6c95f5bc7086ecbea2a6917f3c8c46b46f6f2))
* Hook up fetch all route ([56792b8](https://github.com/HeikaHaku/fm-tools/commit/56792b83bf0305f77737837c89a58762cdd625fb))
* Hook up fetching custom digimon by id to viewer. ([93cd885](https://github.com/HeikaHaku/fm-tools/commit/93cd8857748054184c026ff1181be780b1e7151d))
* Hook up saving to the Custom Digimon Modal. ([f5a7034](https://github.com/HeikaHaku/fm-tools/commit/f5a7034a49b85734671d21717db20c0edad84479))
* Hook up Zod validation for Custom Digimon Back-end. ([897caf7](https://github.com/HeikaHaku/fm-tools/commit/897caf7ea9189d9c1894d270ffb731da2b662556))
* More Zod helpers and type guards ([655a6f8](https://github.com/HeikaHaku/fm-tools/commit/655a6f8d44b47f972dd360483a1558f8080ce3a5))
* Prototype Create Custom Digimon Modal. ([7196880](https://github.com/HeikaHaku/fm-tools/commit/7196880b161b4bef5c443aff8a9bdb5805cf7c55))
* Prototype Custom Digimon Viewer implemented. ([4ca7c92](https://github.com/HeikaHaku/fm-tools/commit/4ca7c92d3d4f42e43d5b2b2fb51421c0d43b8de1))
* Prototype Individual Custom Digimon Viewer. ([7ff95ee](https://github.com/HeikaHaku/fm-tools/commit/7ff95eec7ddf99599ad375e3fd3a1692243929b5))
* Re-implement Custom Digimon BBCode Template ([ffa1e11](https://github.com/HeikaHaku/fm-tools/commit/ffa1e115fbd0656e1c1faffa0a3432964f3caf12))
* Show no image icon for Single Cards ([16c753b](https://github.com/HeikaHaku/fm-tools/commit/16c753b7264723bb3a886d0957b03daf824e289a))


### Bug Fixes

* Add number validation rules to zod schemas. ([e0e4aea](https://github.com/HeikaHaku/fm-tools/commit/e0e4aeafac259887839d7756bfaf942f5b18a96d))
* Add site title to nuxt config. ([3e34c61](https://github.com/HeikaHaku/fm-tools/commit/3e34c614a2e1a9a44d7a94d367227aa3bee212d2))
* Await async functions and use new PaginatedResult typing in custom digimon store. ([d651b4c](https://github.com/HeikaHaku/fm-tools/commit/d651b4c1cf78d06b6c343f082a8063dc9b4b82fa))
* Back-end route using wrong user from user session on custom digimon creation route. ([71c4e60](https://github.com/HeikaHaku/fm-tools/commit/71c4e60c2d1c48b48923805213ef47972cd94213))
* Center text on CustomDigiCards ([6787e25](https://github.com/HeikaHaku/fm-tools/commit/6787e253ba4a1342e7a5a265c39adb4092a26b25))
* Expanding Button height/width ([7409872](https://github.com/HeikaHaku/fm-tools/commit/7409872aac4052b17f359345dda6e07258c46bc8))
* Expanding Button styling again ([2015add](https://github.com/HeikaHaku/fm-tools/commit/2015addbbb9300c60930271fa4a46c60cce12509))
* Fix character modal behavior. ([f317b0f](https://github.com/HeikaHaku/fm-tools/commit/f317b0f12fef73963ad16c5d62266ca2dba8f5de))
* Give Digimon forms _ids for uniqueness tracking where needed ([f677919](https://github.com/HeikaHaku/fm-tools/commit/f6779199d4f53308824b1e52a26953d978ec3e0e))
* Mobile and tablet styling for character form. ([f086d54](https://github.com/HeikaHaku/fm-tools/commit/f086d54ba89d7d067ad15fc21aff3e56f3e0997f))
* **mobile:** Fix mobile layout for Character modal selector. ([5260b8e](https://github.com/HeikaHaku/fm-tools/commit/5260b8ec55557ac2eb9aaaa41fce955000e12fc8))
* removed unintended v-if on mobile modal ([4d475a1](https://github.com/HeikaHaku/fm-tools/commit/4d475a127ef2c28fcc2d4e95582a372b2728caf1))
* Removing _id: false from here added an _id to forms object, which is incorrect ([119aefc](https://github.com/HeikaHaku/fm-tools/commit/119aefc16a8af80aaad231c33ce38bcb6b00c454))
* Styling on form manager. ([e318f02](https://github.com/HeikaHaku/fm-tools/commit/e318f02f3a85f78fcb87e9886d273c9756e80a77))
* Typos ([bf73646](https://github.com/HeikaHaku/fm-tools/commit/bf7364642675d9fc9c814395275820139252143d))

## [2.0.0-beta.1](https://github.com/HeikaHaku/fm-tools/compare/v2.0.0-beta.0...v2.0.0-beta.1) (2025-04-27)


### Features

* Rebuild Enhanced Character Creator in Nuxt with Vuetify 3. ([3fb638e](https://github.com/HeikaHaku/fm-tools/commit/3fb638e8579d3ef09c01bbeceab97a363c55b74a))

## [2.0.0-beta.0](https://github.com/HeikaHaku/fm-tools/compare/v2.0.0-alpha.3...v2.0.0-beta.0) (2025-04-25)


### Features

* Add cart to user store. ([52c03a6](https://github.com/HeikaHaku/fm-tools/commit/52c03a6a6c43b58b2cda7b99cf67653cd2ba0a41))
* Add loading animation. ([c694078](https://github.com/HeikaHaku/fm-tools/commit/c6940788afd8a7c1c824b2661aa7313a91a3de40))
* Add support for font-awesome icons. ([db8fde4](https://github.com/HeikaHaku/fm-tools/commit/db8fde446fc74039f6ab42e45573fdba0b20ad8a))
* Bump Nuxt compatibility to v4. ([f111c8f](https://github.com/HeikaHaku/fm-tools/commit/f111c8fc0fb56b101eb3ea301ae9716e1a8876df))
* Character and Custom Digimon type enhancement. ([b7e17b0](https://github.com/HeikaHaku/fm-tools/commit/b7e17b0679744d400740310203302e180ff2481c))
* Config key-value model to store site-wide settings. ([8a703e1](https://github.com/HeikaHaku/fm-tools/commit/8a703e1da923459d1b1cacc4bcee44497ec79fc1))
* Custom Digimon Back-end implemented ([acb4aab](https://github.com/HeikaHaku/fm-tools/commit/acb4aab5572528b81bdb0b605880348b971446c6))
* **db:** Add Documentation ([b51f253](https://github.com/HeikaHaku/fm-tools/commit/b51f253c2b914118cf6a0c34b187e135e02d2634))
* **db:** Added Doctags for Documentation. ([b8e6394](https://github.com/HeikaHaku/fm-tools/commit/b8e6394e9b22312d6de6d3bc26cac514decd5d92))
* Initialize Shadcn Vue library ([340cdac](https://github.com/HeikaHaku/fm-tools/commit/340cdac7b60f6ff24e4682d4060155126a641425))
* New Home Page using Nuxt and Vuetify 3 ([363f652](https://github.com/HeikaHaku/fm-tools/commit/363f6529ef3c43f944a1262d61315c9a28814821))
* Port Login and Registration to Nuxt with Vuetify 3 and WebAuthN/Passkey and Magic Links ([80ffab2](https://github.com/HeikaHaku/fm-tools/commit/80ffab2a3e34c3b019280d249873b94d7e29ddf5))
* PrimeVue init. ([6504b0b](https://github.com/HeikaHaku/fm-tools/commit/6504b0bfddc3a579b26a25519804be644e8007ed))
* Re-implement EPCalc in Nuxt with Vuetify 3. ([c6b1860](https://github.com/HeikaHaku/fm-tools/commit/c6b18607fbfdb34d4ef1e75cdea8bf9d45cc4f80))
* Set up Resend for Magic Links and later change email requests. ([084ac4c](https://github.com/HeikaHaku/fm-tools/commit/084ac4c6be818a7b095950d40145404dff02015f))
* Zod Schemas for validation. ([9e46ed8](https://github.com/HeikaHaku/fm-tools/commit/9e46ed8d12841820ee6422a462d9d0e03d6debe5))


### Bug Fixes

* Apply defaults to lean calls in shops. ([918441c](https://github.com/HeikaHaku/fm-tools/commit/918441c6db07f3082b8750eb511591c806c95d15))
* **db:** Change duplicate type name to something else. ([b7fd39a](https://github.com/HeikaHaku/fm-tools/commit/b7fd39a50a12a17b24318a6438e470c23a1f39a3))
* **db:** Fix tests after changing Character Service. ([1601d94](https://github.com/HeikaHaku/fm-tools/commit/1601d94c9a73dfa01db1dcd1a63f9a82b91434fc))
* **db:** Get rid of unnecessary imports. ([3f1dda8](https://github.com/HeikaHaku/fm-tools/commit/3f1dda807f792bfafe52a1663a43f5a8ae86a2d1))
* Filter out Energy Points from purchase. ([e7c1451](https://github.com/HeikaHaku/fm-tools/commit/e7c14512059620ad4127432f4a39e2c06d1b3248))
* Fix back-end authentication issues ([0051773](https://github.com/HeikaHaku/fm-tools/commit/0051773f150dd18c0241193a2527332f73eb22f3))
* Fix deleting categories to not delete other category if intended one isn't found. ([7e62ef7](https://github.com/HeikaHaku/fm-tools/commit/7e62ef7ed55e353d3754ee3834257ec3a3d689bc))
* Format output of runtime type generator with prettier. ([4d1ee69](https://github.com/HeikaHaku/fm-tools/commit/4d1ee69eedba10fe85f20978000dcf0e6eae4687))
* Hide things that require being logged in. ([506b3e2](https://github.com/HeikaHaku/fm-tools/commit/506b3e20de69c39f41b883a2aae7fa9c6dbb0091))
* Missed refactor. ([258f485](https://github.com/HeikaHaku/fm-tools/commit/258f485c7f6fd46a542f9dd9e86db4539c3d41ce))
* Server fixes from runtime errors. ([7bf566f](https://github.com/HeikaHaku/fm-tools/commit/7bf566f27d91e77a6d3b4f502df299c41f569863))
* Typo (v-cols instead of v-col) ([93930a6](https://github.com/HeikaHaku/fm-tools/commit/93930a6928d69487aa50e6074ef8887f99618c56))
* Typo in shops.json ([0f0ed68](https://github.com/HeikaHaku/fm-tools/commit/0f0ed68ee112a94258c9990eb2f039f9987fa1d2))
* Use fm.omnious.org for the email, rather than omnious.org ([e650702](https://github.com/HeikaHaku/fm-tools/commit/e650702f3c8392422cd1e15ee0b56fb03e4b3889))
* Various small fixes ([da00dbc](https://github.com/HeikaHaku/fm-tools/commit/da00dbcbc2acaa64eaaa4191bc528f88dcba2710))


## [2.0.0-alpha.3](https://github.com/HeikaHaku/fm-tools/compare/v2.0.0-alpha.2...v2.0.0-alpha.3) (2021-12-20)


### ⚠ BREAKING CHANGES

* **db:** Moved Register to AuthController.

### Features

* **db:** Characters Nest Module, Tests, and various bugfixes. ([0ecda2b](https://github.com/HeikaHaku/fm-tools/commit/0ecda2bd1211356a2bc2854c00d7b266ead096e4))
* **db:** Created files for Stats Nest Module. ([48ad18b](https://github.com/HeikaHaku/fm-tools/commit/48ad18bf7d833ab4f78b9ec0e2c0669230ada2ca))
* **db:** EPCalc Nest Module implemented. ([e284235](https://github.com/HeikaHaku/fm-tools/commit/e28423554425ed1db75135dbf5d7ecca8916b50c))
* **db:** Implemented CharApp Nest Module. ([2f06752](https://github.com/HeikaHaku/fm-tools/commit/2f0675248ae6bb243047ebdcd0fcdf57d4d9dfe2))
* **db:** Implemented Shop Nest Module. ([c13e6f7](https://github.com/HeikaHaku/fm-tools/commit/c13e6f77ea289109e5e3526dab6c86be49b9f631))
* **db:** More Authentication Routes. ([754b011](https://github.com/HeikaHaku/fm-tools/commit/754b011a0d877fbfff56313305c5127fc38c4e97))
* **db:** Moved DB-Nest to DB. ([8c4866b](https://github.com/HeikaHaku/fm-tools/commit/8c4866ba18f70e991871977eb30da3c39171d9bf))
* **db:** Moved Register to AuthController. ([6151a79](https://github.com/HeikaHaku/fm-tools/commit/6151a79498a332e779f2140dff985eab4e4aeb3f))
* **db:** Nestjs UserModule ([3fe854f](https://github.com/HeikaHaku/fm-tools/commit/3fe854f3e4811e840e724963f8d0161bc6aad735))
* **db:** Started converting backend to nestjs. ([d9a7407](https://github.com/HeikaHaku/fm-tools/commit/d9a7407ec6102160cb606b1902cf3020464f8260))
* **db:** Stats Endpoints. ([e3812b2](https://github.com/HeikaHaku/fm-tools/commit/e3812b2296352ce758815e870d99940a3edafbcc))
* **db:** Use Helmet. ([d53808c](https://github.com/HeikaHaku/fm-tools/commit/d53808cda84b5fef7a71232640723194cb397d76))


### Bug Fixes

* Change State to Success after Evaluate Formula. ([bc14568](https://github.com/HeikaHaku/fm-tools/commit/bc14568847fb68a9da9886f3713d71add5a1da55))
* **db:** Numerous bugfixes. ([7702683](https://github.com/HeikaHaku/fm-tools/commit/770268338dc9cbea086cf43e0597d835be19dc25))
* **db:** Route fixes. ([142589b](https://github.com/HeikaHaku/fm-tools/commit/142589b0590a9548ce2a1841f949b8c54fe9303b))
* **db:** Various fixes. ([73889cb](https://github.com/HeikaHaku/fm-tools/commit/73889cb952addd0acc22d9730da7840e55f48b38))
* Various fixes. ([81dc5bb](https://github.com/HeikaHaku/fm-tools/commit/81dc5bb12afe93bd9faff595100d3f2b0b4b4212))

## [2.0.0-alpha.2](https://github.com/HeikaHaku/fm-tools/compare/v2.0.0-alpha.1...v2.0.0-alpha.2) (2021-12-13)


### Features

* Began standardizing types between front and back-ends. ([9169265](https://github.com/HeikaHaku/fm-tools/commit/9169265d56aad8d9def2a6d8a61c3f798a956cb3))
* **db:** Add API Endpoints for Stats. ([d714df1](https://github.com/HeikaHaku/fm-tools/commit/d714df120a4def3bcb4eb2387088b752d1574e42))
* **db:** Added files to prepare for Stats implementation. ([d26ad3b](https://github.com/HeikaHaku/fm-tools/commit/d26ad3b0b862f60bbc05965a7edf29238976dd7a))
* Merged Back-end and Front-end Types. ([a610758](https://github.com/HeikaHaku/fm-tools/commit/a6107585faeb32d02bb6d57b9a8e51a29efc3b01))
* Migrated fm-db to Monorepo. ([d7b7368](https://github.com/HeikaHaku/fm-tools/commit/d7b7368ec8b920374aaa64abd417401d8c6c94f9))
* Reimplement CharApp Template. ([d377464](https://github.com/HeikaHaku/fm-tools/commit/d377464ca6fa754cd7333ff7006028150e670571))
* Replace Quill with Tiptap. ([3a3c98b](https://github.com/HeikaHaku/fm-tools/commit/3a3c98b93b178e86f3c42feaecdd2f02c850c8a4))
* **stats:** Added @fm-tools/stats package. ([4066510](https://github.com/HeikaHaku/fm-tools/commit/406651093e62553d9ef780028edb71bf0cad3ef6))
* **stats:** Added Stats Store Module. ([c0a6113](https://github.com/HeikaHaku/fm-tools/commit/c0a61133c6af8ddbaccae51a4b70cf42d57bf44a))
* Switched Back End to use types from @fm-tools/core ([9f897c1](https://github.com/HeikaHaku/fm-tools/commit/9f897c1ff39eec0a60a3fe9f668f98ac730897f6))
* Switched to Vuedragglable@next ([c48d05b](https://github.com/HeikaHaku/fm-tools/commit/c48d05b38b895c48719d06de804c98f741a2c5cc))
* Use Factories to create Models. ([4c39c32](https://github.com/HeikaHaku/fm-tools/commit/4c39c320660360b217d81d64c56348762c6b635a))


### Bug Fixes

* Changed Build script to Compile on the back-end to prevent the front-end workflow from running it. ([9d6c725](https://github.com/HeikaHaku/fm-tools/commit/9d6c725ed7e02e90d04e55032e1f1bd42b0d6e42))
* **db:** Add Handlers to Stats API Routes. ([f7408a5](https://github.com/HeikaHaku/fm-tools/commit/f7408a563c510db4305df754955e009d630d3fa4))
* **db:** Added better ESLint support. ([3b9701d](https://github.com/HeikaHaku/fm-tools/commit/3b9701dac6e13c64289070e2ba7d28952d9787b9))
* **db:** Added optional route param for wealthiest stat. ([a1ddcbd](https://github.com/HeikaHaku/fm-tools/commit/a1ddcbd18d360bb4f8f9397518f7b265bc566284))
* Minor fixes. ([0b37990](https://github.com/HeikaHaku/fm-tools/commit/0b37990fa59a8bea655e4e9e4322927af783f3a8))
* Update Inventory type to match back-end changes. ([f1f9e0d](https://github.com/HeikaHaku/fm-tools/commit/f1f9e0d8b01baf7c4a68099493f0349d60dd3eee))

## [2.0.0-alpha.1](https://github.com/HeikaHaku/fm-tools/compare/v2.0.0-alpha.0...v2.0.0-alpha.1) (2021-12-11)


### Bug Fixes

* Added back all routes to components. ([8c997fb](https://github.com/HeikaHaku/fm-tools/commit/8c997fba3d368d46f71d67d17130856c00525088))
* Got rid of overrides that were preventing the serve script from working. ([22ef97a](https://github.com/HeikaHaku/fm-tools/commit/22ef97aa103b0dd9aa44c3e7d75a938aa929bd17))
* Update Version In Sidebar. ([c475574](https://github.com/HeikaHaku/fm-tools/commit/c4755743233d55331b2c3e08d57eeb9420f044c8))

## [2.0.0-alpha.0](https://github.com/HeikaHaku/fm-tools/compare/v1.0.7...v2.0.0-alpha.0) (2021-12-11)


### Features

*  Human Component Vue 3 Compat. ([f5c8868](https://github.com/HeikaHaku/fm-tools/commit/f5c8868d490f4ecd444534fc3168ef0b3fee17c6))
* Account Component Vue 3 Compat. ([1205830](https://github.com/HeikaHaku/fm-tools/commit/1205830e400ff12ce842ed731aa3d80a081c54e6))
* Admin and Auth Modules Vue 3 Compat. ([edafd70](https://github.com/HeikaHaku/fm-tools/commit/edafd703ccff778be3a40dda259d32c7c2fc2ea4))
* Admin Character Component Vue 3 Compat. ([9d5a014](https://github.com/HeikaHaku/fm-tools/commit/9d5a01422ec5b51138f473431fdc7eb525de871c))
* Admin Home Component Vue 3 Compat. ([a3bcbc9](https://github.com/HeikaHaku/fm-tools/commit/a3bcbc928a9f088d3ed46ead721896bb1b0d5daf))
* Admin Shops Component Vue 3 Compat. ([00fb362](https://github.com/HeikaHaku/fm-tools/commit/00fb362b572edbc14499fd4202a608084215950d))
* Audit Component Vue 3 Compat. ([8f05283](https://github.com/HeikaHaku/fm-tools/commit/8f05283b219f7bb4a90f1acaf3e0b696aa489180))
* Audit Logs Component. ([545c4b6](https://github.com/HeikaHaku/fm-tools/commit/545c4b60599d06ff254895b4e52255738ffea5cf))
* Cart Component Vue 3 Compat. ([706826e](https://github.com/HeikaHaku/fm-tools/commit/706826eac55213fc0085d30b21a928ebe91bc37b))
* ChangeEmail Component Vue 3 Compat. ([fd9cb19](https://github.com/HeikaHaku/fm-tools/commit/fd9cb19f199c93b39bc8d2fadfde197738b6faad))
* Character Component Vue 3 Compat. ([460b146](https://github.com/HeikaHaku/fm-tools/commit/460b14621d70c4a75bcd96d2d8faf0920065938f))
* CharApp Component Vue 3 Compat. ([79415a4](https://github.com/HeikaHaku/fm-tools/commit/79415a4fece7cec25155540d21c372cd623fc31f))
* Classes Module Vue 3 Compat. ([a596d1a](https://github.com/HeikaHaku/fm-tools/commit/a596d1a58944d1df9421b415431d6dd0f052a9bb))
* Cleaned up Composables and Models. ([1483a5a](https://github.com/HeikaHaku/fm-tools/commit/1483a5a219f031b76e3a196d130ed421eb411a9a))
* Cleaner Vuex Store Modules. ([4b83963](https://github.com/HeikaHaku/fm-tools/commit/4b839634aa3d83ad54a90201c616104555cee8db))
* Converted Login.vue to Vue 3. ([52a7bd9](https://github.com/HeikaHaku/fm-tools/commit/52a7bd9096ccd88c52dd6a77f5403120a43c1a55))
* CustomDigi Component Vue 3 Compat. ([ca59477](https://github.com/HeikaHaku/fm-tools/commit/ca594779734e42eee0987e10e97caacab64a7a7e))
* Digimon Component Vue 3 Compat. ([abc20df](https://github.com/HeikaHaku/fm-tools/commit/abc20df6016430add0fbabc0853f0c391ba5f5b5))
* EP Calc Components Vue 3 Compatbility. ([48cbb88](https://github.com/HeikaHaku/fm-tools/commit/48cbb888917024328a84841356a6cafc2b366091))
* Fetch Audit Logs Store Action. ([c14e3c3](https://github.com/HeikaHaku/fm-tools/commit/c14e3c31f36d8c0e833dea1a86bb53f01339cbbb))
* First composable functions. TODO: Split Utils. ([2a26ff9](https://github.com/HeikaHaku/fm-tools/commit/2a26ff9ec8d78f8011323108d9fe5dbe470e5a47))
* Fixed Cart Types. ([bcccef2](https://github.com/HeikaHaku/fm-tools/commit/bcccef24cc434763f74e4c69e534b433618f987e))
* Formulas Module Vue 3 Compat. ([0a0a6d8](https://github.com/HeikaHaku/fm-tools/commit/0a0a6d80f0f9179c6ba9687721ee06d638581fdf))
* Hide Shop/Item Toggles. ([4214e6a](https://github.com/HeikaHaku/fm-tools/commit/4214e6adc6a5d12fab6f7dc76c924876982deb01))
* Main files converted to Vue 3. ([e97ff89](https://github.com/HeikaHaku/fm-tools/commit/e97ff891438b1da55c0b427f881be3cd78a3b0aa))
* Member Component Vue 3 Compat. ([96e95cc](https://github.com/HeikaHaku/fm-tools/commit/96e95cc29ac53a635b0288dca9a7b29bd0b06f95))
* Members Admin Component Vue 3 Compat. ([67f9e2d](https://github.com/HeikaHaku/fm-tools/commit/67f9e2d574fcb786c6a18923bbd58bf029bd5955))
* More Components Overhauled. ([19257e6](https://github.com/HeikaHaku/fm-tools/commit/19257e6fb1fb08c4852183b3caa66e06eb858a40))
* Nav Components Vue 3 Compat. ([d9956ad](https://github.com/HeikaHaku/fm-tools/commit/d9956ad9e4bf54edd301f2ff2b4fce6eb6a5a15b))
* Nav Store Module for passing parameters to nav routes. ([5e995fe](https://github.com/HeikaHaku/fm-tools/commit/5e995fe362f9159c84e58d0faeec887de004e479))
* NewCharacter Component Vue 3 Compat. ([67d069a](https://github.com/HeikaHaku/fm-tools/commit/67d069a518909579b0f3ada8e28c4d9779e1a6cb))
* Package-based Routes. ([7eb9aa1](https://github.com/HeikaHaku/fm-tools/commit/7eb9aa18e552d2500113167cb3bf8ed44547ed25))
* Partner Component Vue 3 Compat. ([24ccdb3](https://github.com/HeikaHaku/fm-tools/commit/24ccdb30e593222c1805121e3331a54346cd660c))
* Power Levels Module Vue 3 Compatibility. ([4d37d6a](https://github.com/HeikaHaku/fm-tools/commit/4d37d6a0de5db1ea309c7ea6a7b2398c48fe538b))
* PowerLevels Admin Component Vue 3 Compat. ([e5d77d5](https://github.com/HeikaHaku/fm-tools/commit/e5d77d59fb8443f47cdd33651800e5b89b55d142))
* Profile Component Vue 3 Compat. ([212fff3](https://github.com/HeikaHaku/fm-tools/commit/212fff347cc407d4596c0a185aeb381c576e9d87))
* Quick Jump to Active Inventory. closes [#158](https://github.com/HeikaHaku/fm-tools/issues/158) ([6edc57a](https://github.com/HeikaHaku/fm-tools/commit/6edc57a0dd6ba6fb02a2477fe47ef49d6c1c1d45))
* Register Component Vue 3 Compat. ([89ac8a8](https://github.com/HeikaHaku/fm-tools/commit/89ac8a845633ef56be7c283a9dd417ab5115572c))
* ResetPassword Component Vue 3 Compat. ([d4e712d](https://github.com/HeikaHaku/fm-tools/commit/d4e712dd1be2df1c26f8f7de7945299cf1526485))
* Router Vue 3 Compat. ([2c9f97e](https://github.com/HeikaHaku/fm-tools/commit/2c9f97e863414f82c4a96da83dca61fc01caa3d3))
* Shop Component Vue 3 Compat. ([0cd7cea](https://github.com/HeikaHaku/fm-tools/commit/0cd7ceae24faa3f6048420eaa97271e8ae8baeab))
* Shop Store Module Vue 3 Compatibility. ([f9167aa](https://github.com/HeikaHaku/fm-tools/commit/f9167aa5aade91537a1a3d6f274fb1d7b8b20fb9))
* ShopInventory Component Vue 3 Compat. ([7beede9](https://github.com/HeikaHaku/fm-tools/commit/7beede9264a925ac2b2cb177db660ef9b11477aa))
* Shops Update. TODO: Finish Shop Update. ([011f10a](https://github.com/HeikaHaku/fm-tools/commit/011f10a8f63e84ad11dc53ae16245b90ef58db88))
* Split Tools into separate packages with their own versioning. ([a573827](https://github.com/HeikaHaku/fm-tools/commit/a57382774a86c11cd45f64fdd264caf92f9aab28))
* Started Components Overhaul and Type Cleanup ([77f2160](https://github.com/HeikaHaku/fm-tools/commit/77f216004cb28f796f605f822cbde73005806faa))
* Type Definitions for FM-Tools. ([f1130d2](https://github.com/HeikaHaku/fm-tools/commit/f1130d2b1c9d53c06023937418ad258c5a1bc685))
* Updated Plugins. ([a04636e](https://github.com/HeikaHaku/fm-tools/commit/a04636e34888d71f43a11f37fb7284aaa265ed45))
* User, Nav, and Version Modules converted to Vue 3. ([bdfc018](https://github.com/HeikaHaku/fm-tools/commit/bdfc018fa216cbf681e3296b8cc0801c9f348564))
* Vuex Store converted to Vue 3. ([f933d05](https://github.com/HeikaHaku/fm-tools/commit/f933d056f00ba85739867ad2a36dfdec597e8f3d))


### Bug Fixes

* Fixed Cart Limit. ([7410977](https://github.com/HeikaHaku/fm-tools/commit/741097790603b967b72dcf455a217f0ee4f405a2))
* Fixed Sell Bugs and Quantity Updates. ([315185e](https://github.com/HeikaHaku/fm-tools/commit/315185eb17dbf3f92c6de62b93ac8b4b612157f8))
* Hopefully make Router BeforeEach function composable. ([21f7d6e](https://github.com/HeikaHaku/fm-tools/commit/21f7d6e57810da6443e24961f4351141e02c8ea4))

#### 1.0.7 (2020-08-27)

##### New Features

*  Selling Items. (8a3f3dc4)
*  Hide Hidden Shops. (c0d5ac56)
*  Sell Item Action in Store Module. (a654afd5)

##### Bug Fixes

*  Redirect to Login on Sign In button, not Register. (54970788)
*  Send Unformatted Cart to Back-end. (a1d14cf6)
*  Make Cart Respect Item Limits. (60277d63)
*  Fixed Character Select Icon Bug. closes #143 (a8c46835)

##### Other Changes

*  Added Testing Libraries. (d48c60c1)

##### Code Style Changes

*  Added Chevron back to Shop Items. (a18aaf3d)

#### 1.0.6 (2020-08-25)

##### New Features

*  Updated EPCalc to use the new EP Formula. (1f342b76)

#### 1.0.5 (2020-08-25)

##### New Features

*  Verify Email Change. (8368a6d4)
*  Change Password and Email in Account. (09f46d5d)
*  Change Email Store Actions. (372d2dc0)

##### Bug Fixes

*  Reset Form after Finding User. (e63bd735)

##### Other Changes

*  Added Sorting Dependency. (4eb156d4)

#### 1.0.4 (2020-08-25)

##### New Features

*  Added Reset State on Page Reload. (ef33d471)
*  Added ResetPass Nav Links. (bbdf838a)
*  Reset Password Component. (f97fa819)
*  Password Reset Store Actions. (a8683148)
*  Added similar behavior to Account Menu as Select Menu. (ca46b42c)

##### Bug Fixes

*  Type changes. (63af3155)
*  Allow items with no descriptions. (4090461d)
*  Disable Quill Editor if no description. (f1ffde45)

##### Other Changes

*  Updated Linter. (2d7f8139)

##### Code Style Changes

*  More Linter fixes. (73384624)
*  Linter fixes. (cfe34785)
*  Fixed issues with ShopInventory styling. (8c6d4d97)
*  Fixes for shop when closing the drawer. (50e1d595)
*  Moved New Character out of Character Select. (d7db475d)

#### 1.0.3 (2020-08-23)

##### New Features

*  Swapped Textarea with Quill Editor for Shop Item Description. (dbe3bac0)

##### Bug Fixes

*  Go Back Button fix on Edit Characters. (87108c1e)
*  Fixed Edit Character Form New Character/Partner. (4fae97ed)

##### Other Changes

*  Added Vue-Quill-Editor as a dependency. (bfc421f3)

#### 1.0.2 (2020-08-23)

##### New Features

*  Hide Unauthorized Staff from Admin CP Sections. (ce725549)

##### Bug Fixes

*  Update User Details on refresh properly. (cbe96048)
*  Fixed Store Commit. (2d3dc1ab)
*  Shop Inventory Resizing fix. (9842d33c)
*  Fixed Character Edit in Admin CP. (3750e088)
*  Reset Currencies. (09df579e)

##### Code Style Changes

*  Fixed padding issue. (fa1fb86e)
*  Deleted old comments. (affb97f5)
*  Fixed Padding on Edit Classes Component. (924363dd)

#### 1.0.1 (2020-08-22)

##### Refactors

*  Split EditCharacter into two Components. (dfe4b276)
*  Split Members.Vue into three components. (1be89b0a)
*  Removed Admin User mutation. (7b2f4f97)

##### Code Style Changes

*  Added background color to App. (f18c08b4)

## 1.0.0 (2020-08-22)

##### New Features

*  Add or Remove Items from Member's Characters. (6d09f04f)
*  Purchasing Items in Cart. (9568ec3f)
*  Display Inventory. (a19311f8)
*  Veteran Toggle on items. (e24a0f82)
*  Show Veteran Discount. (36d87a97)
*  Buying Items. (9ffab626)

##### Bug Fixes

*  Update Active Character when reloading Profile. (765faebd)
*  Linter Warning. (18850cf9)

##### Other Changes

*  Updated Home Message. (8acc95ec)

##### Code Style Changes

*  Smaller Icon. (32e0dd7d)

#### 0.9.6 (2020-08-21)

##### Bug Fixes

*  Unset Deleted Character if Selected. (4466232a)

#### 0.9.5 (2020-08-21)

##### New Features

*  Create Character/Partners for Members. (0f65f121)
*  More Changing Select Character Icons. (9fa395e2)

##### Bug Fixes

*  Fixed Profile Bug. closes #111 (4bcc4eca)

##### Other Changes

*  Updated scripts. (1df8bc70)

#### 0.9.4 (2020-08-21)

##### New Features

*  Edit Currency and Veteran Status. (06fe189d)

##### Bug Fixes

*  Modify User fix. (fe540a74)
*  Fixed Update Character/Partner in Admin CP. (ff109144)
*  Bugfix on Shop Entry Character Selection. (19b7dff7)

##### Other Changes

*  Added Dependency. (fd17dba5)

#### 0.9.3 (2020-08-21)

##### New Features

*  Hidden Classes. closes #94 (6d4c148a)

#### 0.9.2 (2020-08-21)

##### New Features

*  Massive re-write of Edit Members component. (b4bdfb9e)

##### Other Changes

*  Updated dependencies. (bdb06c8f)

##### Code Style Changes

*  Background color by default. (2401afa6)

#### 0.9.1 (2020-08-20)

##### New Features

*  Prompt for Character Selection before entering shop. closes #100 (53282c46)
*  Member List in Edit Member Component. (255bd773)
*  Fetch All Members Store Action. (4de51fe0)

##### Bug Fixes

*  Fix Character Select not showing up or changing. closes #98 (3ac74665)
*  Disable Edit when switching from New Partner. (045fd4ee)
*  Fixed Deletion Bug. closes #99 (d5018bf6)
*  Linter Errors. (23da5922)

##### Code Style Changes

*  Deleted Console Logs. (c5e5f7cc)

### 0.9.0 (2020-08-20)

##### Build System / Dependencies

* **deps-dev:**
  *  Bump @vue/cli-plugin-eslint from 4.5.3 to 4.5.4 (4dbcb9c2)
  *  Bump @vue/cli-plugin-vuex from 4.5.3 to 4.5.4 (c67542c8)
  *  Bump @typescript-eslint/eslint-plugin (7fd74444)
  *  Bump @vue/cli-plugin-pwa from 4.5.3 to 4.5.4 (e4736a4e)
  *  Bump @vue/cli-plugin-babel from 4.5.3 to 4.5.4 (530dab94)

##### New Features

*  Character/Partner Deletion Store Modules. (32cc9276)
*  Partner Deletion. (a581ee0f)
*  Character Deletion. (64c4d9fb)
*  Partners Profile Section. (cc1b1a03)
*  Partner Creation and Editing. (239b0014)
*  Update Character. (94a4e4f2)
*  Enhanced Profile Page. (e7254e94)
*  Basic View Member Page. (aff3e500)
*  Edit Character Component (4c8eb90a)
*  Edit Character Tracked in Store. (3813f922)
*  Added Character Selector to Main App Bar. (98ebc919)
*  Added New Character Modal. (3a595889)
*  Handle Redirect on Login Properly. (b9757d6f)
*  Added Characters Store Module. (a2026768)

##### Bug Fixes

*  Fix Misc Errors. (81acdeef)
*  Unset Partner on navigation properly. (624a4730)
*  Null Reference fix. (eef73b7b)
*  Fixed Typo on Profile. (cd40946e)
*  Reset classes when changing type. (4f8fcbd7)
*  Update Character Fixes. (fe1edb6b)
*  Make Sure Classes are Loaded. (d7152661)
*  Don't push route if you're already on the page. (d933abcc)
*  Load Shop Properly. (b009becd)

##### Other Changes

*  Removed Console Log. (36a78944)
*  Remove Console Log. (bff820ef)
*  Updated Nav Links. (8e707683)
* //github.com/HeikaHaku/fm-shop (dd18d23e)
*  Change Message On Home Component. (99575641)
*  Cleanup of Admin Store Module. (def4e68e)
*  Disabled Shop for Maintenance. (6c4ca8cb)

##### Refactors

*  Renamed UpdateCharacter to Character, and allow Creating Characters. (5a2c95ad)
*  Renamed Character to NewCharacter. (6f386c6c)
*  Renamed EditCharacter to UpdateCharacter. (84ffa9d7)
*  Split Nav Bar Stuff into Components. (77ea382d)
*  Cleanup of User Store Module. (6f4d5b28)

##### Code Style Changes

*  Broke up Profile into Router View, updated Nav Links. (f0ffee55)
*  Changed all Text Areas to Auto Grow. (11d1724b)

#### 0.8.6 (2020-08-18)

##### Bug Fixes

*  Hide Form After Deleting Shop or Item. (9b825aed)

##### Other Changes

*  No Counter on Edit, and more Limit Fixes. (5e4b95e2)

#### 0.8.5 (2020-08-18)

##### New Features

*  Convert Shop Page to use back-end data. (81110b06)
*  Add Restriction Field to Edit Shop. (392c71bc)

##### Bug Fixes

*  Fixed Cart Item Limits. (21454738)

#### 0.8.4 (2020-08-17)

##### Build System / Dependencies

* **deps-dev:**  Bump eslint from 7.6.0 to 7.7.0 (e5a9d102)
* **deps:**  Bump vue-prism-editor from 1.2.0 to 1.2.2 (75c1431b)

##### New Features

*  Upload Shops Button and Style Fixes. (1de307a8)
*  Upload Shops.json Action in Store. (2e551ad6)

##### Other Changes

* //github.com/HeikaHaku/fm-shop (0e0d3b50)
*  Temporarily disabled NPM Audit until Vue updates to fix security issue. (41f900a1)

#### 0.8.3 (2020-08-17)

##### New Features

*  Added Perfect Scrollbar to some components. (d369747a)

##### Code Style Changes

*  Massive Improvements to Styling of Edit Shops Component. (6a1122d3)
*  Hide Scrollbar unless needed. (25ad4039)

#### 0.8.2 (2020-08-17)

##### New Features

*  Total Number and Price in Cart. (4be24882)

#### 0.8.1 (2020-08-17)

##### New Features

*  Can't Edit Cart Quantity Above Item Limit. (25b33a95)
*  Close Cart if Empty. (c450e910)

### 0.8.0 (2020-08-17)

##### New Features

*  Added Shop Cart. (8222a7a0)
*  Empty Cart on Logout. (091babb0)
*  Added Cart Store Module. (b16ff540)

##### Bug Fixes

*  Fixed Original Name variable. (6d1e5fd0)

##### Refactors

*  Fixed Component Name of Shop. (09ba9d3f)
*  Deleted Loading.vue (cf719478)

##### Code Style Changes

*  Added back Shopping Cart Title. (9f0b477d)

### 0.7.0 (2020-08-17)

##### New Features

*  Updated Nav Links. (409dd996)
*  Added Edit Shops Component to Admin CP. (88474795)
*  Added Shops Store Module. (f005ee43)

##### Other Changes

*  Updated Scripts. (7afb6b88)

##### Refactors

*  Renamed Shops.vue to Shop.vue (b68fdd58)

#### 0.6.4 (2020-08-16)

##### New Features

*  Shop Revision. (59ceea10)

##### Code Style Changes

*  Centered Item Descriptions. (c78c78b4)
*  Background Color for Shop. (84858be9)

#### 0.6.3 (2020-08-16)

##### New Features

*  Ported Digimon.vue to use backend (Temporary if Data Model Changes.) (52d79c08)

##### Bug Fixes

*  Don't Show Digimon Classes in Human Form. (709faadc)

#### 0.6.2 (2020-08-16)

##### New Features

*  Updated Workflow to be more efficient. (42ab2e44)

##### Bug Fixes

*  Query Database For Classes in Char App. (9d1eb53f)

#### 0.6.1 (2020-08-15)

##### New Features

*  Disable Non-Implemented Links. (81b5502e)
*  Ported Human App Form to Back-end. (d42844f0)
*  Fixed sorting for Power Levels and Formulas. (7ec1b2dd)

##### Other Changes

*  Update README.md (ed407562)

##### Code Style Changes

*  Loading Animation and Delete All Button. (6f81d93b)
*  Remove Console log. (021a7923)

### 0.6.0 (2020-08-15)

##### New Features

*  Classes Admin CP Component. (3445c641)
*  Added Classes Store Module. (feda2ac2)
*  Added New Status Getters to Store Modules. (e85156ba)

##### Refactors

*  Deleted unnecessary Actions from Formula Module. (88959bab)

##### Code Style Changes

*  Deleted unnecessary CSS. (37d6518f)

#### 0.5.2 (2020-08-15)

##### New Features

*  Added New Status Getters to Store Modules. (e85156ba)

##### Refactors

*  Deleted unnecessary Actions from Formula Module. (88959bab)

#### 0.5.1 (2020-08-14)

##### New Features

*  Added Transitions to Admin CP Pages. (d9c3492b)
*  Added new Loading animations. (3ed40b2d)
*  Added Transitions to Admin CP. (d8659bfb)

##### Bug Fixes

*  Removed unused dispatch. (5b08c7cc)

##### Other Changes

*  Removed scope on App.vue SCSS. (fa04c653)

### 0.5.0 (2020-08-14)

##### New Features

*  Convert EPCalc Tool to New Version. (9519aac2)
*  Error Popup if User Not Found. (b990164a)
*  Evaluate Formula Store Functions. (c140afa6)
*  Check Version on page load. (93ecaed1)
*  Version Store Module. (bf991405)

##### Bug Fixes

*  Fix Delete Power Level Function. (0762d622)
*  Missing parameter description in Shop Model. (dd11224d)

#### 0.4.2 (2020-08-13)

##### New Features

*  Power Levels Component (facd6ec9)
*  Power Levels Store Module. (4bd3d94c)

##### Refactors

*  Simplified Sort, Refactored Links. (a2e85fd5)

##### Code Style Changes

*  Make Nav Links Bigger. (9f79a2fd)

#### 0.4.1 (2020-08-13)

##### Bug Fixes

*  Temporary Fix for Security issue. (636fc87b)
*  Fixed Sorted Formulas. (e7175e65)
*  Disabled Persistent Vuex. (c614ab7b)
*  Fixed Linter Warnings. (b445743b)

##### Other Changes

*  Status Badges (45803c3c)
*  Added Build workflow for Master Branch. (65aada5b)

##### Code Style Changes

*  Make Audit last, so Build can complete first. (5ccfb354)

### 0.4.0 (2020-08-13)

##### New Features

*  Updated Routes. (89e6529b)
*  Added Formula Editor. (f62d02a2)
*  Add PrismEditor. (09658d71)
*  Added Formulas Store Module. (da050ed2)
*  Added Member Role. (3047439d)
*  Nav Updates. (ef7bf786)
*  Include Loading Component. (c687b800)
*  Admin Component (764781f4)
*  Loading Component Placeholder. (c021fdcc)
*  AdminHome component. (ccc733b8)
*  EditMember Component (6a859759)
*  New Store Module. (6ae6fdad)
*  Display Version Number. (6e9f924e)

##### Bug Fixes

*  Fix for titles of pages not in Nav object. (e77ac94e)
*  Disable Update Member Button if Not Authorized. (3f258a21)
*  Fixed Vue Errors. (f7271a60)
*  Standardize data. (5fec33f0)
*  Don't cache profile data. Re-request it on refresh. (a9f4d02b)
*  Enabled Member Update. (b72cdde6)
*  Registration Auto Login fix. (eb458b24)

##### Other Changes

*  Updated tsconfig. (548575e7)
*  Updated Deps. (e8595ec4)

##### Refactors

*  Renamed EditMember to Members. (feccb812)

### 0.3.0 (2020-08-12)

##### Build System / Dependencies

* **deps-dev:**
  *  Bump @vue/cli-plugin-router from 4.5.2 to 4.5.3 (e5dcca29)
  *  Bump @vue/cli-plugin-vuex from 4.5.2 to 4.5.3 (4b4e291c)
  *  Bump @vue/cli-plugin-babel from 4.5.2 to 4.5.3 (eee4a6d9)
  *  Bump @vue/cli-plugin-typescript from 4.5.2 to 4.5.3 (f2a40e45)
  *  Bump @vue/cli-plugin-pwa from 4.5.2 to 4.5.3 (cc196a1c)

##### New Features

*  Navigation and Authentication updates. (2eef25aa)
*  Changed routes. (42a6dbb8)
*  Barebones Profile page. (9d097cad)
*  Set Axios defaults on page load. (c9f06656)
*  Register now uses Vuex Store Authentication. (777006c2)
*  Login now uses Vuex Store Authentication. (f9d927c9)
*  Changed Authentication to use Vuex Store. (ee80362f)
*  Axios defaults. (39e36d56)

##### Other Changes

*  Updated Dependencies. (5e9592af)
*  Deleted Views. (e41ba0a4)
*  Updated .gitignore (e122a2a0)
*  New Dependencies. (67c9f206)

##### Code Style Changes

*  Formatting changes. (ceb2a72d)

### 0.2.0 (2020-08-11)

##### Build System / Dependencies

* **deps-dev:**
  *  Bump @typescript-eslint/parser from 3.7.1 to 3.8.0 (cff80a4e)
  *  Bump sass-loader from 9.0.2 to 9.0.3 (31929212)
  *  Bump @typescript-eslint/eslint-plugin (3ef570b2)
  *  Bump eslint from 7.5.0 to 7.6.0 (298c88db)
  *  Bump @typescript-eslint/eslint-plugin (55cad721)
  *  Bump @typescript-eslint/parser from 3.6.1 to 3.7.1 (08be8222)
  *  Bump vue-cli-plugin-vuetify from 2.0.6 to 2.0.7 (5d07c29b)
  *  Bump eslint from 7.4.0 to 7.5.0 (70b84006)
  *  Bump typescript from 3.9.6 to 3.9.7 (6f157b5b)
  *  Bump @vue/cli-plugin-eslint from 4.4.4 to 4.4.6 (0a07d313)
  *  Bump vuetify-loader from 1.5.0 to 1.6.0 (b2dc06b0)
  *  Bump typescript from 3.9.5 to 3.9.6 (4a4a2d5d)
  *  Bump @vue/cli-plugin-vuex from 4.4.4 to 4.4.6 (71a14589)
  *  Bump sass-loader from 8.0.2 to 9.0.2 (25f46824)
  *  Bump sass from 1.26.8 to 1.26.10 (488d8afa)
  *  Bump @vue/cli-plugin-pwa from 4.4.4 to 4.4.6 (20ed592b)
  *  Bump @vue/cli-plugin-babel from 4.4.4 to 4.4.6 (d5d86224)
* **deps:**
  *  Bump vuetify from 2.3.7 to 2.3.8 (cc73a36e)
  *  Bump vuetify from 2.3.6 to 2.3.7 (e1bdf4a6)
  *  Bump vuetify from 2.3.4 to 2.3.6 (eaa195db)
  *  Bump vue-class-component from 7.2.3 to 7.2.5 (2ed0a42d)
  *  Bump vue-property-decorator from 8.5.0 to 9.0.0 (8de9ccb0)
  *  Bump vuetify from 2.3.1 to 2.3.4 (191a2fbf)

##### New Features

*  Title and Favicon changes. (867cbb4f)
*  Added Vue Router. (88e26354)
*  Added Home Component (abcf36f3)
*  SweetAlert2 Added. (cd168981)
*  Added Nav Model. (c006e1fa)
*  Added Router View Components. (5117ffe0)
*  Merged EP Calc into FM-Shop. (830a5490)
*  Merged Character App into FM-Shop. (24028599)
*  Added Router. (90368d7a)
*  Display Shops and Inventory. (e01c7d3d)
*  Initial Shop Display Logic. (77b6559a)

##### Bug Fixes

*  No Implicit Any Disabled for one line. (afb3a05d)
*  Added Return Type. (013f9113)
*  eslint fixes. (ed1c3c35)
*  Fixed Dest's shop typos. (ec8e250f)
*  Fixed error. (a3597ad3)

##### Other Changes

*  Updated domain. (105cf52d)
*  Dependency Updates. (7e2275fa)
*  Updated tsconfig. (e1d03e11)
*  Dependency Updates. (955818ec)
*  Style Rule Changes. (71e7fc12)
* //github.com/HeikaHaku/fm-shop (497caf3b)

##### Refactors

*  Moved Shop Components into subfolder. (76809671)

##### Code Style Changes

*  Changed variable names and text placeholders. (9c2a3351)
*  Formatting. (52c003c7)
*  Formatting updates to shops.json. (05f0fcdb)
*  Align Start instead of Center. (1acf91f9)
