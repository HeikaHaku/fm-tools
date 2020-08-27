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