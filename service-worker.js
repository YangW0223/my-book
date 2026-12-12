/* Built with an immutable allowlist. Downloads commit only after every file verifies. */
'use strict';
const MANIFEST = {"books":[{"bytes":4018700,"directory":"conversationally-speaking","files":[{"bytes":1396,"path":"conversationally-speaking/assets/styles/book-navigation.css","sha256":"42cd03a204508f2451ec80a74eeb2eab8079d2d62a5dd4e11568ffb5e205f726","type":"css"},{"bytes":5101,"path":"conversationally-speaking/assets/styles/catalogue.css","sha256":"f7a3537f2485019334ccf9908354777f37af535bf5eaffc888c29fccf5d45e76","type":"css"},{"bytes":149,"path":"conversationally-speaking/assets/styles/chapter-five.css","sha256":"75081c0b7db90a077aa7063ebb6a33f914fb65f6a4b01d40248e11c3243157d4","type":"css"},{"bytes":175,"path":"conversationally-speaking/assets/styles/chapter-four.css","sha256":"6da0d2b0625a6c12568684fedbf748fbabfb9f604b4f5f1e4a2baa45dbc53ca6","type":"css"},{"bytes":8159,"path":"conversationally-speaking/assets/styles/content-base.css","sha256":"8f8828254a459bb543c541d74b083dfe91a61bf082d60255afa7bd6da9176214","type":"css"},{"bytes":481,"path":"conversationally-speaking/assets/styles/content-chapter-13.css","sha256":"c9beed773c80d1c71623eb40fc2f2e6b5b38412d41136dda303a3cc4baa93478","type":"css"},{"bytes":738,"path":"conversationally-speaking/assets/styles/content-comparison.css","sha256":"aca630d231472fc929f71838f8ac72a715772b097c1927682179e6166f1661db","type":"css"},{"bytes":1803,"path":"conversationally-speaking/assets/styles/content-dialogue.css","sha256":"e0b94f26f3a412d52f9b8692bcf7426be02e3bd193e4e67fbf3f71d053fbaccb","type":"css"},{"bytes":518,"path":"conversationally-speaking/assets/styles/content-letters.css","sha256":"5bcc7457cc586ed5779b70380c83e43c6feb086b7ddda7d22f786f778d4d890e","type":"css"},{"bytes":520,"path":"conversationally-speaking/assets/styles/original-download.css","sha256":"686d7182a2dfab9fb7402078dd7a151d72ae8a64fe86f1502a6d4596886090b4","type":"css"},{"bytes":80838,"path":"conversationally-speaking/bookmarks.html","sha256":"aa794b29d2d4c7254da78714c1c9d2e007966f9f994ca2ec355992ccb4b66e19","type":"html"},{"bytes":684493,"path":"conversationally-speaking/index.html","sha256":"edc39d97342e5e769fdc8423f981b46ccbb5e49426fbeead28ca8a15e48e1ff0","type":"html"},{"bytes":78593,"path":"conversationally-speaking/notes.html","sha256":"3213307288d94c9ea4b289ea4a8fd0a1d23d9151a8f1ab37a139ad13d6131432","type":"html"},{"bytes":78623,"path":"conversationally-speaking/practice.html","sha256":"0bdeabf53b8dde3fb8d025cfa8acd1ad54d161f430c893b727248f2d4abcb43b","type":"html"},{"bytes":81564,"path":"conversationally-speaking/reading-data.html","sha256":"a1850d582834d2abd2ab6d80592b11f7da55c15543fec712ca91c07ee86326d4","type":"html"},{"bytes":78632,"path":"conversationally-speaking/review.html","sha256":"a6835b1dc80ef560bd1cf03ae96409e82e76e72cede3324f87a32f8df984dcbb","type":"html"},{"bytes":388796,"path":"conversationally-speaking/search.html","sha256":"ad1ae1b7a117454660f48387c5a3dc98511d6c683d4dbdbb536ae7c4be3abdd0","type":"html"},{"bytes":92835,"path":"conversationally-speaking/谈话的力量-作者序言-中文全译.html","sha256":"6fa030552a5be87448aad20dd1e88f52ae90caec21d4adb61b74355598a80eb7","type":"html"},{"bytes":107202,"path":"conversationally-speaking/谈话的力量-第一章-中文全译.html","sha256":"4e3b47c1583316dc5e211fd5f8bfc22bafbb9dbde5db154b6d11a697d1dcd674","type":"html"},{"bytes":99301,"path":"conversationally-speaking/谈话的力量-第七章-中文全译.html","sha256":"73e8d7b91f8753059c7e435499d5d15a4a41f67202019c19593d6805bfffcedb","type":"html"},{"bytes":369558,"path":"conversationally-speaking/谈话的力量-第三章-中文全译.html","sha256":"31f64304bfbc97f5775a594d73586ef81a0f3f39034e2e34f8491c71d97e9667","type":"html"},{"bytes":103806,"path":"conversationally-speaking/谈话的力量-第九章-中文全译.html","sha256":"4ef46337f42208fa62d80b8057b948a651e7e9f38cb76335d8380c7ee7039934","type":"html"},{"bytes":160372,"path":"conversationally-speaking/谈话的力量-第二章-中文全译.html","sha256":"cf871fb2b8632354f64e78990ec6ca468cd3a7c6da4e1df6804a1350ba7485e2","type":"html"},{"bytes":111484,"path":"conversationally-speaking/谈话的力量-第五章-中文全译.html","sha256":"a2472af4e8c447664bf11beb77ef2d4df603d15cd75c7668673501d93b0ee827","type":"html"},{"bytes":130709,"path":"conversationally-speaking/谈话的力量-第八章-中文全译.html","sha256":"fec36ef3bffc936ee8c73aa965e3c5b9fb71574471ea8454a20613de73144f5b","type":"html"},{"bytes":100274,"path":"conversationally-speaking/谈话的力量-第六章-中文全译.html","sha256":"4c072c4e2fe69dca0a4dfc41bea082d3eeb96024c926c314b4a5deed147230d3","type":"html"},{"bytes":111697,"path":"conversationally-speaking/谈话的力量-第十一章-中文全译.html","sha256":"1e39d5dec7117bd407e346bc0d7b35f8cae74576471e05552d93607d119a05f4","type":"html"},{"bytes":91829,"path":"conversationally-speaking/谈话的力量-第十三章-中文全译.html","sha256":"b1a2c2d410d096814e0f765705d398f5b34b301534f8872df2ec4b5e30c45953","type":"html"},{"bytes":457680,"path":"conversationally-speaking/谈话的力量-第十二章-中文全译.html","sha256":"12aefe0fd13b3d4bb5c65477420fe9052665e6058bd97148196e8a370acfec20","type":"html"},{"bytes":108648,"path":"conversationally-speaking/谈话的力量-第十章-中文全译.html","sha256":"8d60cc96a3598cf52f9456eeae7910a04c9ad202e34427d504eeeecc91a4f773","type":"html"},{"bytes":96385,"path":"conversationally-speaking/谈话的力量-第四章-中文全译.html","sha256":"7f655adcd7ab4824d8839353f8d5cc80a6f97aef14c11ebef57077652f1d7308","type":"html"},{"bytes":18377,"path":"shared/offline/offline-client.js","sha256":"b5b224d8ea90d54f85b3149ec048f30e7515a38fc66196dfe8a0069c3ad29b53","type":"script"},{"bytes":105897,"path":"shared/reader/reader-navigation.css","sha256":"ce3e9a381e22f6984738b3ce1783b763a6839f4b0e21a222253b66410e764b1a","type":"css"},{"bytes":65500,"path":"shared/reader/reader-navigation.js","sha256":"97817cf08461484a841fefc846f9d873078875e40a205255834dcb954060fe36","type":"script"},{"bytes":9017,"path":"shared/reader/reader-notes.css","sha256":"b4f520ee5c54186f75561c3cb0ead6fecd3a353db039b9d29d8bd562cade12db","type":"css"},{"bytes":28944,"path":"shared/reader/reader-notes.js","sha256":"86c0a0b887eab8a73b8a46da1f467cf7969831f9be877f4b79df521a66de654d","type":"script"},{"bytes":7520,"path":"shared/reader/reader-practice.css","sha256":"b69857c1f6307ee37b148cad868fac217269c5764ec34640c486065b0b520581","type":"css"},{"bytes":25914,"path":"shared/reader/reader-practice.js","sha256":"c3a9469f180111d2bab59031395ae1ed84fe3e011c1f370c95d50eb633c4532c","type":"script"},{"bytes":9973,"path":"shared/reader/reader-review.css","sha256":"2a793780d17f3c4abd3700da4832009f799aa948f6c1638ec3d22fba31a8eac2","type":"css"},{"bytes":30778,"path":"shared/reader/reader-review.js","sha256":"dbc8eddd319b46ad5384ad48a26ce0260372a3cb1ab837f6c055c86093b095ff","type":"script"},{"bytes":4439,"path":"shared/reader/reader-search.css","sha256":"72b096256082e882758423c085657aee191622846dea2885c6c5227e817fa4b1","type":"css"},{"bytes":18531,"path":"shared/reader/reader-search.js","sha256":"44de17ab4b80f4b41f0d41506348dea8620ccbaf51c173f8b2c7103d9c11fa93","type":"script"},{"bytes":28842,"path":"shared/reader/reader-store.js","sha256":"ecbf9470979a002012d55fe0297f4eb929e3b93679f2d2a4655e80a2c9ffdf88","type":"script"},{"bytes":21520,"path":"shared/reader/reader-study-store.js","sha256":"ea75693ed61bb97ae01073b9106a6dc18377839d06b7b36ecbb0f6f6dd8042b0","type":"script"},{"bytes":783,"path":"shared/reader/reader-theme.js","sha256":"f7652e7cb5fab1c7f0e079a461d30310b63b0dfbb957ab64a9385946319467b2","type":"script"},{"bytes":9585,"path":"shared/ui/site.css","sha256":"1090b5fb2ac39a0d40a1e5fa343afee72bdfe63fac84a36cffe258c958eba0a9","type":"css"},{"bytes":721,"path":"shared/ui/site.js","sha256":"f643d90f4e59365d5d10a6679ad9d56f72692b0dd10923f85a333fea76a15ab6","type":"script"}],"id":"conversationally-speaking","pageCount":21,"title":"谈话的力量","version":"9f76048248956ef262f4"},{"bytes":11603388,"directory":"atomic-habits","files":[{"bytes":357296,"path":"atomic-habits/about-author.html","sha256":"66f8b643a72fe56aeb47b925aaeb507ea6c50f9098d93a445a6b308abd53aec0","type":"html"},{"bytes":90714,"path":"atomic-habits/acknowledgments.html","sha256":"f46d9691939d9bcce420ae4dad86087d8481051231cf9d1bb549d40c8e587c8f","type":"html"},{"bytes":239699,"path":"atomic-habits/appendix-lessons.html","sha256":"99b59e41c24bdcef809492558a7b7d9575ccff5d94aa6097ea0d7ac0f525e872","type":"html"},{"bytes":362433,"path":"atomic-habits/appendix-resources.html","sha256":"12cb49aca15bcabe014f578e5fc2510e07e1c3612392ec938bc9d980e754caad","type":"html"},{"bytes":4270,"path":"atomic-habits/assets/book-content.css","sha256":"2888e56448a71f6f6fcc2a48be894769442838a99da0f8b9f16329ca14dd909e","type":"css"},{"bytes":92392,"path":"atomic-habits/bookmarks.html","sha256":"fcb47408b6d805bf824497660edffe528782901c878271f86bcce38f44cbc16f","type":"html"},{"bytes":816842,"path":"atomic-habits/chapter-1.html","sha256":"58a9cfff4d0224922dbda0f1d8ec8745d788dc870faa3aa943abc6f3738a5749","type":"html"},{"bytes":252007,"path":"atomic-habits/chapter-10.html","sha256":"d3ec5274a73c44e4629f18bb4f344a4b60f38a2cd73da46365717c811c5b2c7c","type":"html"},{"bytes":254212,"path":"atomic-habits/chapter-11.html","sha256":"dc8fd306a60487d0bebb040f261a6725b3dae3e851752854e067b7a62ff0c3df","type":"html"},{"bytes":254886,"path":"atomic-habits/chapter-12.html","sha256":"3c09e9813889aee19123bfddf2b6f506e8623775655761d8669175a8c0d586f4","type":"html"},{"bytes":253624,"path":"atomic-habits/chapter-13.html","sha256":"6ae7d05ae5ad76414eb455722d161216eccc8aa94f269974ec6bd5db90137112","type":"html"},{"bytes":248506,"path":"atomic-habits/chapter-14.html","sha256":"f558c3826ab16124ede1a042a06d090e02999aceca65aec15d1af336ddf0e33c","type":"html"},{"bytes":258370,"path":"atomic-habits/chapter-15.html","sha256":"b5fc2cc9ffe1089cdd07d6c46a0ad413fcec85f12b698c20abf94758463b6c16","type":"html"},{"bytes":250135,"path":"atomic-habits/chapter-16.html","sha256":"18db3b8897dc3298a8ececb734ec9f4980142e80433e7824ee082808efcaac1a","type":"html"},{"bytes":245091,"path":"atomic-habits/chapter-17.html","sha256":"1fd795b1f394ab350e662dff0c28d20559d6c2b8f63b0a45cf09ca9a34a6ae79","type":"html"},{"bytes":260341,"path":"atomic-habits/chapter-18.html","sha256":"b1813e6b4d73a744f1a45802870565928c05e5abccecea78b37a0ce5ebb2a586","type":"html"},{"bytes":247773,"path":"atomic-habits/chapter-19.html","sha256":"0ed10f48f71b7ca116253bf88fa1b7437671a954a003591b9f1782e9e4608933","type":"html"},{"bytes":1391432,"path":"atomic-habits/chapter-2.html","sha256":"d88322f25c323f5539de264bb0419c2e9fd9ec7ef3e0016d1d5e38fb5f524a26","type":"html"},{"bytes":254523,"path":"atomic-habits/chapter-20.html","sha256":"d6812377c3d5c610e8a93691a54adf780b0f5fcb9efb24d7ba758e92b199547e","type":"html"},{"bytes":798750,"path":"atomic-habits/chapter-3.html","sha256":"2230865c0201badfba3fc7f12d61c0dc9cb86f6925cbf67db7dcb837e353b90e","type":"html"},{"bytes":249579,"path":"atomic-habits/chapter-4.html","sha256":"dbd6f43fd5e749f1de7585e674aeef1c6acc8d9500951da0bba04ac2e15b536f","type":"html"},{"bytes":572755,"path":"atomic-habits/chapter-5.html","sha256":"300059e4e54588570b79f888dbcf4af97cbb23d5457f079257846f3a9ea7ed8c","type":"html"},{"bytes":257575,"path":"atomic-habits/chapter-6.html","sha256":"86eef6104d3f764352452dfe9036c09d47e4aa3ebbbb3721227959b36176bb71","type":"html"},{"bytes":242546,"path":"atomic-habits/chapter-7.html","sha256":"d5046e593230756e19516314932145924aedad876f1d9b1518c7592da98864d4","type":"html"},{"bytes":478354,"path":"atomic-habits/chapter-8.html","sha256":"ea95043567fd90d09a97609473ee861fa90844138fa957ba2bf0ec7f7001487f","type":"html"},{"bytes":466880,"path":"atomic-habits/chapter-9.html","sha256":"5bb7cde25fe00c38c346f4be28aec6eb06b5568cd84f89fd8c664ef0dae49d9c","type":"html"},{"bytes":93793,"path":"atomic-habits/conclusion.html","sha256":"2e8984528f58cb62fe92aa60198fea1861e5e5f3e80592a32a1b4e67266381d5","type":"html"},{"bytes":226584,"path":"atomic-habits/front-matter.html","sha256":"b586b0d0f1434972c0e8df2e0ccd69a058cfe791c6c95234a2507b189cd3712a","type":"html"},{"bytes":246352,"path":"atomic-habits/index.html","sha256":"67b36cdf589fe7cf357fd24a68d3c3ffbf7376a6a55734a4f203d22b47008a8f","type":"html"},{"bytes":107972,"path":"atomic-habits/introduction.html","sha256":"bc6c7b737d291a1779612e87cd9c165829c3ca1407515fd15943a922c07b6eeb","type":"html"},{"bytes":90147,"path":"atomic-habits/notes.html","sha256":"a3d7be1b0e913494f11f2077ff2a626b1e237de11ab18955c375a3d603039f55","type":"html"},{"bytes":90177,"path":"atomic-habits/practice.html","sha256":"46e0549bf5a56ce3ffc585e1db57e6dbd22d69160af9ac2f8916f13a98e374c7","type":"html"},{"bytes":93118,"path":"atomic-habits/reading-data.html","sha256":"72afeda2aaa0e9de9199bff8585051f1388120ffeebf00b8118e2750d650aa6c","type":"html"},{"bytes":90186,"path":"atomic-habits/review.html","sha256":"c3824216f164761004b2623d4e6100ea08258d71e390330ebac45be371bcc23f","type":"html"},{"bytes":734066,"path":"atomic-habits/search.html","sha256":"61f10183f16104adc44983d9493b9808be23b80854ecfaf7cc41e8e392e5a6b9","type":"html"},{"bytes":87113,"path":"atomic-habits/source-notes.html","sha256":"12834cf79c0ac5e24cea84af046c41658324d687bf2aba08d915e94c6f002e00","type":"html"},{"bytes":156554,"path":"atomic-habits/subject-index.html","sha256":"0547967d08e48714a595a274dcb0924d838e5e6eebf21f0903dd1af2c546fa87","type":"html"},{"bytes":18377,"path":"shared/offline/offline-client.js","sha256":"b5b224d8ea90d54f85b3149ec048f30e7515a38fc66196dfe8a0069c3ad29b53","type":"script"},{"bytes":105897,"path":"shared/reader/reader-navigation.css","sha256":"ce3e9a381e22f6984738b3ce1783b763a6839f4b0e21a222253b66410e764b1a","type":"css"},{"bytes":65500,"path":"shared/reader/reader-navigation.js","sha256":"97817cf08461484a841fefc846f9d873078875e40a205255834dcb954060fe36","type":"script"},{"bytes":9017,"path":"shared/reader/reader-notes.css","sha256":"b4f520ee5c54186f75561c3cb0ead6fecd3a353db039b9d29d8bd562cade12db","type":"css"},{"bytes":28944,"path":"shared/reader/reader-notes.js","sha256":"86c0a0b887eab8a73b8a46da1f467cf7969831f9be877f4b79df521a66de654d","type":"script"},{"bytes":7520,"path":"shared/reader/reader-practice.css","sha256":"b69857c1f6307ee37b148cad868fac217269c5764ec34640c486065b0b520581","type":"css"},{"bytes":25914,"path":"shared/reader/reader-practice.js","sha256":"c3a9469f180111d2bab59031395ae1ed84fe3e011c1f370c95d50eb633c4532c","type":"script"},{"bytes":9973,"path":"shared/reader/reader-review.css","sha256":"2a793780d17f3c4abd3700da4832009f799aa948f6c1638ec3d22fba31a8eac2","type":"css"},{"bytes":30778,"path":"shared/reader/reader-review.js","sha256":"dbc8eddd319b46ad5384ad48a26ce0260372a3cb1ab837f6c055c86093b095ff","type":"script"},{"bytes":4439,"path":"shared/reader/reader-search.css","sha256":"72b096256082e882758423c085657aee191622846dea2885c6c5227e817fa4b1","type":"css"},{"bytes":18531,"path":"shared/reader/reader-search.js","sha256":"44de17ab4b80f4b41f0d41506348dea8620ccbaf51c173f8b2c7103d9c11fa93","type":"script"},{"bytes":28842,"path":"shared/reader/reader-store.js","sha256":"ecbf9470979a002012d55fe0297f4eb929e3b93679f2d2a4655e80a2c9ffdf88","type":"script"},{"bytes":21520,"path":"shared/reader/reader-study-store.js","sha256":"ea75693ed61bb97ae01073b9106a6dc18377839d06b7b36ecbb0f6f6dd8042b0","type":"script"},{"bytes":783,"path":"shared/reader/reader-theme.js","sha256":"f7652e7cb5fab1c7f0e079a461d30310b63b0dfbb957ab64a9385946319467b2","type":"script"},{"bytes":9585,"path":"shared/ui/site.css","sha256":"1090b5fb2ac39a0d40a1e5fa343afee72bdfe63fac84a36cffe258c958eba0a9","type":"css"},{"bytes":721,"path":"shared/ui/site.js","sha256":"f643d90f4e59365d5d10a6679ad9d56f72692b0dd10923f85a333fea76a15ab6","type":"script"}],"id":"atomic-habits","pageCount":36,"title":"原子习惯","version":"3490a6e8d21848a9bc29"},{"bytes":7077343,"directory":"asking-the-right-questions","files":[{"bytes":1734,"path":"asking-the-right-questions/assets/reading.css","sha256":"071619cf95e19149d989d2582bb938dd579422bba5ac656634b70fc9a8b910a8","type":"css"},{"bytes":102707,"path":"asking-the-right-questions/back-index.html","sha256":"3a39f5c53fc30665fc5920f34af92c70b0463c920524629cf779809e00318d07","type":"html"},{"bytes":77252,"path":"asking-the-right-questions/bookmarks.html","sha256":"6e105add4f3e12c4c966b620fc2a0a883982e56ecec342b4d8da330dc90aac1a","type":"html"},{"bytes":863546,"path":"asking-the-right-questions/chapter-1.html","sha256":"f6fd760f0ea9d122d1cdab0a11d6110ddd1a257ffa9f5394b953a3d671bd52ac","type":"html"},{"bytes":224275,"path":"asking-the-right-questions/chapter-10.html","sha256":"e1254107d797df866872ea7a960f5da4146096b79236d3b585a0aa5e25eff912","type":"html"},{"bytes":150969,"path":"asking-the-right-questions/chapter-11.html","sha256":"6b019d810a5d89c71b16d2de0f6313de805bfa339ca24dc23b0b148e70e65c91","type":"html"},{"bytes":84925,"path":"asking-the-right-questions/chapter-12.html","sha256":"03ce95e4daabb2d015f8915fc396e8109263c57571a7d73373350e24b50eb06b","type":"html"},{"bytes":392338,"path":"asking-the-right-questions/chapter-13.html","sha256":"8c49acef5a049f065f9936402f5b07d60bff7f28cda5c9f86d51fb3eb0d5f547","type":"html"},{"bytes":88636,"path":"asking-the-right-questions/chapter-2.html","sha256":"8ad47a4ebc1572d0f9f2ecc0963e19e6c5e7f484f5432dd89e59eb64a5b7cef0","type":"html"},{"bytes":309971,"path":"asking-the-right-questions/chapter-3.html","sha256":"1d00fe9617515f6d0a19ed59fe38d77fd2659ec2c3e313cad724a6eeeadd89fb","type":"html"},{"bytes":196991,"path":"asking-the-right-questions/chapter-4.html","sha256":"6858521038dcc97727c12f0b71a1e68288d43c5d2ac0230a14d7a5443bcc79d9","type":"html"},{"bytes":315124,"path":"asking-the-right-questions/chapter-5.html","sha256":"491c66c588325509baffe090ac6b27e468df774d5b67635b0b2c13afaa3c0d9e","type":"html"},{"bytes":219924,"path":"asking-the-right-questions/chapter-6.html","sha256":"7a0664be8afdeca9e51148d7a9ae00a11f4a013ba1a9c5b6707c845fbb312feb","type":"html"},{"bytes":138256,"path":"asking-the-right-questions/chapter-7.html","sha256":"b5e6fceb8a74dd426c6955d66edcbae8653d444062ef08e9a963077e3e6f6da6","type":"html"},{"bytes":250497,"path":"asking-the-right-questions/chapter-8.html","sha256":"9102eb05f34610383c94c44342e57c6ee991a6307e9dc820ab0e1f5e19bdbb87","type":"html"},{"bytes":422012,"path":"asking-the-right-questions/chapter-9.html","sha256":"d8cd24bafabf6d5ec2ceca536b94c08012c6d396588b056156acef8b62444222","type":"html"},{"bytes":878597,"path":"asking-the-right-questions/front-matter.html","sha256":"fe5b2bf0e0ec1db5e1ee80b4a7fdbe4fc4662bba86a75d9b477d241c9cfe165b","type":"html"},{"bytes":885246,"path":"asking-the-right-questions/index.html","sha256":"30d962d61593deae036d792fc81ec57b81b7e5ffacba39b0beb03009aa60f7ba","type":"html"},{"bytes":75007,"path":"asking-the-right-questions/notes.html","sha256":"90ddc8e380714539446d3015c34524df29c00654ab12c27728b88027f0f80288","type":"html"},{"bytes":75037,"path":"asking-the-right-questions/practice.html","sha256":"d06acede6f17cce01d6d7794acb3c63afa204de79310bfb5b94d25fbae4e9c76","type":"html"},{"bytes":79598,"path":"asking-the-right-questions/preface.html","sha256":"0a817a808717b1287093457bb3621076f83ec0e1469744b84ccaa6e6b32e1889","type":"html"},{"bytes":77978,"path":"asking-the-right-questions/reading-data.html","sha256":"68154b4684e936d8e70a227705ce7aab1007ba1ae9416ca96e20365bfa8a7e47","type":"html"},{"bytes":75046,"path":"asking-the-right-questions/review.html","sha256":"1f692ad6786f142c20a8b23ffab5fb43ffae1eda9b696e9a8fbbfc30715c99a7","type":"html"},{"bytes":620154,"path":"asking-the-right-questions/search.html","sha256":"bf201aeb6bbf4233aa8df4e7c67a15850109c1088bebfaddb14e664c6d2a9b89","type":"html"},{"bytes":85182,"path":"asking-the-right-questions/table-of-contents.html","sha256":"0ea2a8f0d30deebdcbe5af2651247eaacc2bcaf8f6110d2e449463ec334ffaaa","type":"html"},{"bytes":18377,"path":"shared/offline/offline-client.js","sha256":"b5b224d8ea90d54f85b3149ec048f30e7515a38fc66196dfe8a0069c3ad29b53","type":"script"},{"bytes":105897,"path":"shared/reader/reader-navigation.css","sha256":"ce3e9a381e22f6984738b3ce1783b763a6839f4b0e21a222253b66410e764b1a","type":"css"},{"bytes":65500,"path":"shared/reader/reader-navigation.js","sha256":"97817cf08461484a841fefc846f9d873078875e40a205255834dcb954060fe36","type":"script"},{"bytes":9017,"path":"shared/reader/reader-notes.css","sha256":"b4f520ee5c54186f75561c3cb0ead6fecd3a353db039b9d29d8bd562cade12db","type":"css"},{"bytes":28944,"path":"shared/reader/reader-notes.js","sha256":"86c0a0b887eab8a73b8a46da1f467cf7969831f9be877f4b79df521a66de654d","type":"script"},{"bytes":7520,"path":"shared/reader/reader-practice.css","sha256":"b69857c1f6307ee37b148cad868fac217269c5764ec34640c486065b0b520581","type":"css"},{"bytes":25914,"path":"shared/reader/reader-practice.js","sha256":"c3a9469f180111d2bab59031395ae1ed84fe3e011c1f370c95d50eb633c4532c","type":"script"},{"bytes":9973,"path":"shared/reader/reader-review.css","sha256":"2a793780d17f3c4abd3700da4832009f799aa948f6c1638ec3d22fba31a8eac2","type":"css"},{"bytes":30778,"path":"shared/reader/reader-review.js","sha256":"dbc8eddd319b46ad5384ad48a26ce0260372a3cb1ab837f6c055c86093b095ff","type":"script"},{"bytes":4439,"path":"shared/reader/reader-search.css","sha256":"72b096256082e882758423c085657aee191622846dea2885c6c5227e817fa4b1","type":"css"},{"bytes":18531,"path":"shared/reader/reader-search.js","sha256":"44de17ab4b80f4b41f0d41506348dea8620ccbaf51c173f8b2c7103d9c11fa93","type":"script"},{"bytes":28842,"path":"shared/reader/reader-store.js","sha256":"ecbf9470979a002012d55fe0297f4eb929e3b93679f2d2a4655e80a2c9ffdf88","type":"script"},{"bytes":21520,"path":"shared/reader/reader-study-store.js","sha256":"ea75693ed61bb97ae01073b9106a6dc18377839d06b7b36ecbb0f6f6dd8042b0","type":"script"},{"bytes":783,"path":"shared/reader/reader-theme.js","sha256":"f7652e7cb5fab1c7f0e079a461d30310b63b0dfbb957ab64a9385946319467b2","type":"script"},{"bytes":9585,"path":"shared/ui/site.css","sha256":"1090b5fb2ac39a0d40a1e5fa343afee72bdfe63fac84a36cffe258c958eba0a9","type":"css"},{"bytes":721,"path":"shared/ui/site.js","sha256":"f643d90f4e59365d5d10a6679ad9d56f72692b0dd10923f85a333fea76a15ab6","type":"script"}],"id":"asking-the-right-questions","pageCount":24,"title":"学会提问（第 12 版）","version":"bc2ca40670e91eab3a25"},{"bytes":19774847,"directory":"thinking-fast-and-slow","files":[{"bytes":18377,"path":"shared/offline/offline-client.js","sha256":"b5b224d8ea90d54f85b3149ec048f30e7515a38fc66196dfe8a0069c3ad29b53","type":"script"},{"bytes":105897,"path":"shared/reader/reader-navigation.css","sha256":"ce3e9a381e22f6984738b3ce1783b763a6839f4b0e21a222253b66410e764b1a","type":"css"},{"bytes":65500,"path":"shared/reader/reader-navigation.js","sha256":"97817cf08461484a841fefc846f9d873078875e40a205255834dcb954060fe36","type":"script"},{"bytes":9017,"path":"shared/reader/reader-notes.css","sha256":"b4f520ee5c54186f75561c3cb0ead6fecd3a353db039b9d29d8bd562cade12db","type":"css"},{"bytes":28944,"path":"shared/reader/reader-notes.js","sha256":"86c0a0b887eab8a73b8a46da1f467cf7969831f9be877f4b79df521a66de654d","type":"script"},{"bytes":7520,"path":"shared/reader/reader-practice.css","sha256":"b69857c1f6307ee37b148cad868fac217269c5764ec34640c486065b0b520581","type":"css"},{"bytes":25914,"path":"shared/reader/reader-practice.js","sha256":"c3a9469f180111d2bab59031395ae1ed84fe3e011c1f370c95d50eb633c4532c","type":"script"},{"bytes":9973,"path":"shared/reader/reader-review.css","sha256":"2a793780d17f3c4abd3700da4832009f799aa948f6c1638ec3d22fba31a8eac2","type":"css"},{"bytes":30778,"path":"shared/reader/reader-review.js","sha256":"dbc8eddd319b46ad5384ad48a26ce0260372a3cb1ab837f6c055c86093b095ff","type":"script"},{"bytes":4439,"path":"shared/reader/reader-search.css","sha256":"72b096256082e882758423c085657aee191622846dea2885c6c5227e817fa4b1","type":"css"},{"bytes":18531,"path":"shared/reader/reader-search.js","sha256":"44de17ab4b80f4b41f0d41506348dea8620ccbaf51c173f8b2c7103d9c11fa93","type":"script"},{"bytes":28842,"path":"shared/reader/reader-store.js","sha256":"ecbf9470979a002012d55fe0297f4eb929e3b93679f2d2a4655e80a2c9ffdf88","type":"script"},{"bytes":21520,"path":"shared/reader/reader-study-store.js","sha256":"ea75693ed61bb97ae01073b9106a6dc18377839d06b7b36ecbb0f6f6dd8042b0","type":"script"},{"bytes":783,"path":"shared/reader/reader-theme.js","sha256":"f7652e7cb5fab1c7f0e079a461d30310b63b0dfbb957ab64a9385946319467b2","type":"script"},{"bytes":9585,"path":"shared/ui/site.css","sha256":"1090b5fb2ac39a0d40a1e5fa343afee72bdfe63fac84a36cffe258c958eba0a9","type":"css"},{"bytes":721,"path":"shared/ui/site.js","sha256":"f643d90f4e59365d5d10a6679ad9d56f72692b0dd10923f85a333fea76a15ab6","type":"script"},{"bytes":258754,"path":"thinking-fast-and-slow/about-the-author.html","sha256":"b29b0a26833860d266478721a90fc41e7c3ed3a8627e797f4598f4e27a8a342d","type":"html"},{"bytes":141247,"path":"thinking-fast-and-slow/acknowledgments.html","sha256":"7051f9615c823005c4974687d0a92a1bcdfbbdeb25312b085f01085ad9cfb3ae","type":"html"},{"bytes":140748,"path":"thinking-fast-and-slow/also-by.html","sha256":"9834480115f3af0d87ea0f571d6a97b155d069039d0dcea482760f8fa4676dc3","type":"html"},{"bytes":191917,"path":"thinking-fast-and-slow/appendix-a.html","sha256":"495414c314fe5cdcc5cf8a1622babe91adfab6cf0b44aeb2f3e9bc5da3494097","type":"html"},{"bytes":444369,"path":"thinking-fast-and-slow/appendix-b.html","sha256":"1053f8376efac591ee3bb70191b4bda763738e3bc75953008cb9263253ca25b8","type":"html"},{"bytes":3447,"path":"thinking-fast-and-slow/assets/reading.css","sha256":"9daeda1d682e53e6c3ca29ebf591f5d6d19fadfb89a753d1ac2f6527a0f0c663","type":"css"},{"bytes":309916,"path":"thinking-fast-and-slow/author-notes.html","sha256":"39b9d55e1541a53c339599e5840b073a98c81e14253074d0f5d446e2012134c0","type":"html"},{"bytes":146653,"path":"thinking-fast-and-slow/bookmarks.html","sha256":"b6786dae226da2bbde1eba02ff722d1371be94f020447715605be7a0a1bc0163","type":"html"},{"bytes":984370,"path":"thinking-fast-and-slow/chapter-1.html","sha256":"4d45c689ffddbcadb1ada51d6100c69e498d3cc25d2f46ab69eb9c1a9096c609","type":"html"},{"bytes":166779,"path":"thinking-fast-and-slow/chapter-10.html","sha256":"baaeecff9cb15d3f005a9c45330d606c70973ab92f72558ac289ed8140b38025","type":"html"},{"bytes":166896,"path":"thinking-fast-and-slow/chapter-11.html","sha256":"7357bd34c8e89652af1a9165fece59219834fe9fc24226a979556507dbbc29ae","type":"html"},{"bytes":160606,"path":"thinking-fast-and-slow/chapter-12.html","sha256":"aadab1779dd8237607494f2b1f53823d0c302275099fc16032a753adb4123a57","type":"html"},{"bytes":164419,"path":"thinking-fast-and-slow/chapter-13.html","sha256":"10d8ee123a0534b0aad76da0da582d2b648cc237ec7c7858e045aa4eaaf5391a","type":"html"},{"bytes":164378,"path":"thinking-fast-and-slow/chapter-14.html","sha256":"3d18e19b71cb2c4864b1129e501a60dc951869a28716bd0fe9f5c6b1ad754bf6","type":"html"},{"bytes":679769,"path":"thinking-fast-and-slow/chapter-15.html","sha256":"58026807cfefa8b10ea3a0b63759bdfcb674c11995d480c47c12f28ff44fac2e","type":"html"},{"bytes":161872,"path":"thinking-fast-and-slow/chapter-16.html","sha256":"4d955fc0f1f6cce44fc735d47cb08fe22cc15f71d6013658c2ee5fb4d40ae095","type":"html"},{"bytes":176322,"path":"thinking-fast-and-slow/chapter-17.html","sha256":"0cea11136341144e147e4b20fb7c8367764c354d200c0043d2e871e5ff955172","type":"html"},{"bytes":164537,"path":"thinking-fast-and-slow/chapter-18.html","sha256":"357e75d9a5de557e065e17021041c17d348b6da7fff95dc633815047c66361f6","type":"html"},{"bytes":168668,"path":"thinking-fast-and-slow/chapter-19.html","sha256":"fc5a2b359c11b14267349cfe0c91f7f20ebde993b574c7ad15552628f729a52f","type":"html"},{"bytes":164913,"path":"thinking-fast-and-slow/chapter-2.html","sha256":"75852141cc42f65c72b380d9867365706b413df634f5ffa0a71fded13a591266","type":"html"},{"bytes":171937,"path":"thinking-fast-and-slow/chapter-20.html","sha256":"7bf504c8e096789e555117b3a5917285f0910e599b98a646732b1357e886891f","type":"html"},{"bytes":169477,"path":"thinking-fast-and-slow/chapter-21.html","sha256":"bdf7cab9a9e901140c0c6d6f0778dc96ba98c60fa409d5567027942083126793","type":"html"},{"bytes":168370,"path":"thinking-fast-and-slow/chapter-22.html","sha256":"d61ea55f391dab18fd471cbe0a4f5191b30b0d349ff2ee097c14a525ee83d919","type":"html"},{"bytes":164485,"path":"thinking-fast-and-slow/chapter-23.html","sha256":"ca94146518587d3d5f6e420baf16f5d6c7fb68a1686d9fd9584d6955adea9a9d","type":"html"},{"bytes":171054,"path":"thinking-fast-and-slow/chapter-24.html","sha256":"8c700b948b8666e225e76dc832ea542d595e5c64d5cd0de0b7bc69adf5cdb83c","type":"html"},{"bytes":340396,"path":"thinking-fast-and-slow/chapter-25.html","sha256":"cb3adeb2def32eff79c8c90654ea3c79b1269cd9c831230080b56e739ad33aed","type":"html"},{"bytes":358854,"path":"thinking-fast-and-slow/chapter-26.html","sha256":"43339f29e6ced6c9ebb933d2e253e47e94f632a1a4b7863072121415491726bf","type":"html"},{"bytes":407647,"path":"thinking-fast-and-slow/chapter-27.html","sha256":"e32b40af8c2e7d80fe004959f0e4707440e258cd8880b22961408975bdf5342c","type":"html"},{"bytes":218190,"path":"thinking-fast-and-slow/chapter-28.html","sha256":"d85d0249226e2824a55a98a094460413ee30e98cb8a4e6c9985f8328fe88fe83","type":"html"},{"bytes":633159,"path":"thinking-fast-and-slow/chapter-29.html","sha256":"ac5737e3384ef29eb280bf4987511238f7b94d383da7fc8aebb13dd4c3fe793b","type":"html"},{"bytes":170699,"path":"thinking-fast-and-slow/chapter-3.html","sha256":"dac3d1a453940ce1877fe2df2e11e43fe74650e84a2d8cd681891f50c0f20243","type":"html"},{"bytes":172890,"path":"thinking-fast-and-slow/chapter-30.html","sha256":"98c54e7925f64347466bc7156d8e05cb1d5d472060c3eb167dc3a966f0848a43","type":"html"},{"bytes":524909,"path":"thinking-fast-and-slow/chapter-31.html","sha256":"4faf344dc9fb073e663202711e0da82a27864f8c163c9b39afc7b594ca2107d3","type":"html"},{"bytes":172874,"path":"thinking-fast-and-slow/chapter-32.html","sha256":"d69483b3d750bd8b2084b3aef54f5fe7f26e5b4b57eebf07ed5e6a69fdeb1e7a","type":"html"},{"bytes":165069,"path":"thinking-fast-and-slow/chapter-33.html","sha256":"9c29cba464812a414693e13fa903acb5115f18c1f57c99dac654419d4454a4c4","type":"html"},{"bytes":299083,"path":"thinking-fast-and-slow/chapter-34.html","sha256":"b3a64b0174869192b0f7a9b10f989aba54a62866242a3b3a9d3e383f1603cca8","type":"html"},{"bytes":463858,"path":"thinking-fast-and-slow/chapter-35.html","sha256":"b4942d1fdffbbfc4ecbd0442d5a401349b53ef0dc2eb7878161a11190d49e198","type":"html"},{"bytes":152621,"path":"thinking-fast-and-slow/chapter-36.html","sha256":"1652ee183222e9c0f42c3f12ade2331d1576d07fb6be18943d558c90a3de68dd","type":"html"},{"bytes":161035,"path":"thinking-fast-and-slow/chapter-37.html","sha256":"4f01c3248c5c6fa3d5f8becdfd72c2762c1e841717b5e1cb9156da2097bc9a92","type":"html"},{"bytes":348205,"path":"thinking-fast-and-slow/chapter-38.html","sha256":"594822a54816b9d83d61df2263a3e2e80eb90343c30723e7b24f7d117a780948","type":"html"},{"bytes":894052,"path":"thinking-fast-and-slow/chapter-4.html","sha256":"6f76594e1b09cb49f95e85bb7d5e252507997ee0104aed333f74f5d067d8f9bd","type":"html"},{"bytes":395936,"path":"thinking-fast-and-slow/chapter-5.html","sha256":"dd247ddfe993720ba735acfb944fa22ae26d441356b5fcee3f8c9b3443bcc015","type":"html"},{"bytes":160575,"path":"thinking-fast-and-slow/chapter-6.html","sha256":"9e06536123bb83eee4c27d2b57fab67488b9f536753e8f954176bcd18018dba0","type":"html"},{"bytes":260630,"path":"thinking-fast-and-slow/chapter-7.html","sha256":"873cd3bb66d6a949eb6d39d9bca90de317b4d493d7591f18562e53aa81e36249","type":"html"},{"bytes":353483,"path":"thinking-fast-and-slow/chapter-8.html","sha256":"44eee58de699f1cd5bb9f7049a61e125dd0f63e9b5bc6bf6e476eb51ce7170dd","type":"html"},{"bytes":549480,"path":"thinking-fast-and-slow/chapter-9.html","sha256":"f6157502c8939961660e1e536409c03de9e3784f9d4c9fd03bb30d7f104dea2c","type":"html"},{"bytes":170767,"path":"thinking-fast-and-slow/conclusions.html","sha256":"f96454bc56c649aa44c990ee7bb5d01e6cf95b8748a2363412d84452a58d8ae3","type":"html"},{"bytes":1394536,"path":"thinking-fast-and-slow/front-matter.html","sha256":"534a7527e3b251e45d09f179687d26a3856051ead33b94a0117f885774672146","type":"html"},{"bytes":1039982,"path":"thinking-fast-and-slow/index.html","sha256":"948c36bc514ec84281b13c9c00bbe09257d133188f058f803e2c59f661865863","type":"html"},{"bytes":174736,"path":"thinking-fast-and-slow/introduction.html","sha256":"b33388a943cdeaaecb195446dbcfe68fd3891122cad2005928a8ae2259ba0e4b","type":"html"},{"bytes":174712,"path":"thinking-fast-and-slow/newsletter.html","sha256":"7728a596098ed8059a32c88909dfa19b0d547fd3bfeec669fb0b433b914c29d7","type":"html"},{"bytes":144408,"path":"thinking-fast-and-slow/notes.html","sha256":"276866cc69f7c4a6eceefd2ea140abfe4afe765e09710922aeb723566ab4b3dc","type":"html"},{"bytes":140176,"path":"thinking-fast-and-slow/part-1.html","sha256":"a5cccaea41dac42bd455f9cc26dceec477abf04004fb1c397b827e25da132a0a","type":"html"},{"bytes":140194,"path":"thinking-fast-and-slow/part-2.html","sha256":"3c0597ceb83a956eaf0d92329c13b7eab54c352132dcf0010490e1b73675c149","type":"html"},{"bytes":139999,"path":"thinking-fast-and-slow/part-3.html","sha256":"719f5237ba13e5b29bc34ed2225433d7e3868fbc6f319124f419632d9a3e8127","type":"html"},{"bytes":140174,"path":"thinking-fast-and-slow/part-4.html","sha256":"8bd5a64522f989147a8fbb1904616d21921aa0a37557874946230f5316f61099","type":"html"},{"bytes":139853,"path":"thinking-fast-and-slow/part-5.html","sha256":"76f646c9e933c25f6546b5e57493c31d5c3cc8e17f10ea8c4be5c93f617335c0","type":"html"},{"bytes":144438,"path":"thinking-fast-and-slow/practice.html","sha256":"b37f06eb1f1b1ad7e9cbd826a79b6721b0cdbe7a4968e78d1c694dc45884b3a8","type":"html"},{"bytes":147379,"path":"thinking-fast-and-slow/reading-data.html","sha256":"4d612e3cceec3a6c7c5fd13838aaaa8bc39a99b7070c66157386f02f41ea2ecb","type":"html"},{"bytes":144447,"path":"thinking-fast-and-slow/review.html","sha256":"e98c3ca15d898c90dabdac51cd0c2d7ffde4cc8d243b09e41b3c560fee9366f4","type":"html"},{"bytes":1748140,"path":"thinking-fast-and-slow/search.html","sha256":"ad1a57b10f964ca20fb11a91a4ad9f5f41c24dcabab95bd5e14f62e156138154","type":"html"},{"bytes":212989,"path":"thinking-fast-and-slow/subject-index.html","sha256":"6236a14bfb2f83d9bd094e961e78a77d94dcf6712d7f25f7e710a0e897a7399b","type":"html"},{"bytes":182028,"path":"thinking-fast-and-slow/table-of-contents.html","sha256":"a5936ef54b778f395dd106cbff108038b53fdaea851ce560defd22fe719b97ad","type":"html"}],"id":"thinking-fast-and-slow","pageCount":62,"title":"思考，快与慢","version":"28b5a6ea8e82e5e33cae"},{"bytes":42300648,"directory":"influence","files":[{"bytes":82431,"path":"influence/about-the-author.html","sha256":"734df709deb4d3a2e1e50025912e1caaecbaffcafaaab31dbc423aac63780fb4","type":"html"},{"bytes":86313,"path":"influence/about-the-publisher.html","sha256":"5a25f43b00f47e0b4fb42ff986bcb4249ba12a724d5e19ef34ef6e1a24168018","type":"html"},{"bytes":85064,"path":"influence/acknowledgments.html","sha256":"bedba0fcdf72f4199d8fa1b6a43a33628a37960de4264a5fa72091decef56d51","type":"html"},{"bytes":3013,"path":"influence/assets/reading.css","sha256":"53cb9792e593decdbf5ea863aae4bf55cd6143a581a277f9150fa9cd19d319e2","type":"css"},{"bytes":244120,"path":"influence/author-notes.html","sha256":"94808136f7bfa12dd001ee31250b0b00cfb14ecb309b29b229b72265e4014be7","type":"html"},{"bytes":860791,"path":"influence/backmatter-image.html","sha256":"1027f9f52006462d9a68ef5f1c977f25ceeea63a487996cf260a13a5f5e37d11","type":"html"},{"bytes":317044,"path":"influence/bibliography.html","sha256":"632cf58a76968e15948f067ee9b1ebab5f1a1f76441218f74952808a84edb81c","type":"html"},{"bytes":88218,"path":"influence/bookmarks.html","sha256":"3c4a734fbea17de15eaf9de7b981bab60940433181a9bae149107737e1f3ee6b","type":"html"},{"bytes":535252,"path":"influence/bookperk-ad.html","sha256":"c8f2a2d2cd1c099add1df16167d9a19ed1c7ec3ed8345396f152abf2ba476fd9","type":"html"},{"bytes":2227824,"path":"influence/chapter-1.html","sha256":"b96fd1c916ce7785c484279a93ac31930a1aac0f8f17e3e7d4b7513d0443120e","type":"html"},{"bytes":2994175,"path":"influence/chapter-2.html","sha256":"b0254e94b40373cf52443e75c1dc0c0f0eda5557deab30822e6a5551c4ede749","type":"html"},{"bytes":6123144,"path":"influence/chapter-3.html","sha256":"70680b0fbb9c339ff7da70a9486dc1093f4eb277a13b456601520554a3acf424","type":"html"},{"bytes":6505295,"path":"influence/chapter-4.html","sha256":"0b5339581c21d9b78d9ad957bc41ebeb5ba038cac272f53a5da5617242c41733","type":"html"},{"bytes":2777052,"path":"influence/chapter-5.html","sha256":"18742dbac4c6e0c6c56cce6e39d1aaf32e379ec06c74e985a8ecb540ff975273","type":"html"},{"bytes":3831077,"path":"influence/chapter-6.html","sha256":"223701c9c1551723d3d059e3b558cd39abb47e082fc16a28aeff36a02f9e24ac","type":"html"},{"bytes":2991883,"path":"influence/chapter-7.html","sha256":"636c2485a0ad6a89286bb8b2e13462d51e5af89c30c6cfe7a5eb7f54ba02ece9","type":"html"},{"bytes":6563687,"path":"influence/chapter-8.html","sha256":"8617a35c1e6fd50e846e3c25f161635350e5214a03f12e56f0984fbf4b6442fc","type":"html"},{"bytes":648794,"path":"influence/chapter-9.html","sha256":"ed6bf7d725c47a8d0e1128a833470c530d5843d6c18e786caaa78513b2abfbd7","type":"html"},{"bytes":84454,"path":"influence/copyright.html","sha256":"34b8fda765a4b09c056294e842e9f4a498eaa093606d35370725f074accd0365","type":"html"},{"bytes":1387236,"path":"influence/cover.html","sha256":"99813e6a04c0cfc39cff36fa93ca897d88515bcaa8d5a2bbb94f909b65d861b9","type":"html"},{"bytes":81481,"path":"influence/dedication.html","sha256":"b280d07b81259a42650285f7f28a7864616e80aa5229c35f5b827c390fe06e07","type":"html"},{"bytes":139571,"path":"influence/index.html","sha256":"da1acf4598cd649e2c87015b9be3225508066ba08baa5ab339001a117b571404","type":"html"},{"bytes":89953,"path":"influence/introduction.html","sha256":"a771e868630fbea4b06edaef11ad626b19b1dacdc2a8683d53f822fa647e07af","type":"html"},{"bytes":85973,"path":"influence/notes.html","sha256":"c23242e3e2f62eb5639efc06766663ed0e6e7fba9d4d3b922effb1db7d1565a3","type":"html"},{"bytes":86003,"path":"influence/practice.html","sha256":"bb0706f674f40eef36e2e161934fb3797b19cf892e922abc7c6a44f1d3ddc66e","type":"html"},{"bytes":86133,"path":"influence/praise.html","sha256":"f73bccc2d3bbda2cad6eebcccde86c2a5645fd7e76d96341a69ebb307feded83","type":"html"},{"bytes":87026,"path":"influence/preface.html","sha256":"333e74d69deba95231fba0f0a7c6a2fb3fc27656fa3a5570aa2486fbb26f05aa","type":"html"},{"bytes":88944,"path":"influence/reading-data.html","sha256":"35cdb85b3c991d51928450a5e38db2ef1fbd30ea9b3b288730ac71ee31ba5a8f","type":"html"},{"bytes":86012,"path":"influence/review.html","sha256":"2e4c58a32d84ca557b0985bc753bcc371e694ac2a0d142aefd5dd96607670863","type":"html"},{"bytes":1707308,"path":"influence/search.html","sha256":"a3a1b59c4d877c0f463f67f87d0597e98b303d2b19a6e11338c042971a395212","type":"html"},{"bytes":392660,"path":"influence/subject-index.html","sha256":"c635e73533bf6c24532e219ab692cf1249189da71b7c64cba978226bc9766ffc","type":"html"},{"bytes":84192,"path":"influence/table-of-contents.html","sha256":"9e2d49a08630b5ae91c91ad14b8171dcc8c16be7c04e8e5de0ba25b60748ba01","type":"html"},{"bytes":462184,"path":"influence/title-page.html","sha256":"458789ecf3a27e26ba23149142ea80c7eb6b217e1223095b24b5b87562b476cc","type":"html"},{"bytes":18377,"path":"shared/offline/offline-client.js","sha256":"b5b224d8ea90d54f85b3149ec048f30e7515a38fc66196dfe8a0069c3ad29b53","type":"script"},{"bytes":105897,"path":"shared/reader/reader-navigation.css","sha256":"ce3e9a381e22f6984738b3ce1783b763a6839f4b0e21a222253b66410e764b1a","type":"css"},{"bytes":65500,"path":"shared/reader/reader-navigation.js","sha256":"97817cf08461484a841fefc846f9d873078875e40a205255834dcb954060fe36","type":"script"},{"bytes":9017,"path":"shared/reader/reader-notes.css","sha256":"b4f520ee5c54186f75561c3cb0ead6fecd3a353db039b9d29d8bd562cade12db","type":"css"},{"bytes":28944,"path":"shared/reader/reader-notes.js","sha256":"86c0a0b887eab8a73b8a46da1f467cf7969831f9be877f4b79df521a66de654d","type":"script"},{"bytes":7520,"path":"shared/reader/reader-practice.css","sha256":"b69857c1f6307ee37b148cad868fac217269c5764ec34640c486065b0b520581","type":"css"},{"bytes":25914,"path":"shared/reader/reader-practice.js","sha256":"c3a9469f180111d2bab59031395ae1ed84fe3e011c1f370c95d50eb633c4532c","type":"script"},{"bytes":9973,"path":"shared/reader/reader-review.css","sha256":"2a793780d17f3c4abd3700da4832009f799aa948f6c1638ec3d22fba31a8eac2","type":"css"},{"bytes":30778,"path":"shared/reader/reader-review.js","sha256":"dbc8eddd319b46ad5384ad48a26ce0260372a3cb1ab837f6c055c86093b095ff","type":"script"},{"bytes":4439,"path":"shared/reader/reader-search.css","sha256":"72b096256082e882758423c085657aee191622846dea2885c6c5227e817fa4b1","type":"css"},{"bytes":18531,"path":"shared/reader/reader-search.js","sha256":"44de17ab4b80f4b41f0d41506348dea8620ccbaf51c173f8b2c7103d9c11fa93","type":"script"},{"bytes":28842,"path":"shared/reader/reader-store.js","sha256":"ecbf9470979a002012d55fe0297f4eb929e3b93679f2d2a4655e80a2c9ffdf88","type":"script"},{"bytes":21520,"path":"shared/reader/reader-study-store.js","sha256":"ea75693ed61bb97ae01073b9106a6dc18377839d06b7b36ecbb0f6f6dd8042b0","type":"script"},{"bytes":783,"path":"shared/reader/reader-theme.js","sha256":"f7652e7cb5fab1c7f0e079a461d30310b63b0dfbb957ab64a9385946319467b2","type":"script"},{"bytes":9585,"path":"shared/ui/site.css","sha256":"1090b5fb2ac39a0d40a1e5fa343afee72bdfe63fac84a36cffe258c958eba0a9","type":"css"},{"bytes":721,"path":"shared/ui/site.js","sha256":"f643d90f4e59365d5d10a6679ad9d56f72692b0dd10923f85a333fea76a15ab6","type":"script"}],"id":"influence","pageCount":32,"title":"影响力（2021 年增订版）","version":"fa5780779539fab99c0c"},{"bytes":4139512,"directory":"never-split-the-difference","files":[{"bytes":74053,"path":"never-split-the-difference/about-the-authors.html","sha256":"c1572f9fa559268097f5a2c1cadf979e4fc330baa1a9172284eb636dff623989","type":"html"},{"bytes":75304,"path":"never-split-the-difference/about-the-publisher.html","sha256":"8aa3fa9c6fac65115305a7d5bf3012556b1e222e33625ddf40ef9765eda3513a","type":"html"},{"bytes":79133,"path":"never-split-the-difference/acknowledgments.html","sha256":"e0e9fccb79a4de54fd95061b2ddf957f8ebf4c209362d6b3acef0be99cdc3b9f","type":"html"},{"bytes":88012,"path":"never-split-the-difference/appendix.html","sha256":"2cc34a9b258aeefb3fd5b57b8843ef2c18e57a06cedb53d91cff8bd1e3bc61d2","type":"html"},{"bytes":1746,"path":"never-split-the-difference/assets/reading.css","sha256":"ff53b6f5fa012974e815ebe5c0fe2520dc3e3fe91806c6afe8c40c20bfbb6828","type":"css"},{"bytes":80035,"path":"never-split-the-difference/bookmarks.html","sha256":"a2b08d4200922678f1b46ffed65090902abc0a5579f65cc14905cf0eea236589","type":"html"},{"bytes":119885,"path":"never-split-the-difference/chapter-1.html","sha256":"ab69e5ef4ff1b1d5e41ddada3ab4e20554db9fc84beda4cdd2833320f9acd78d","type":"html"},{"bytes":141702,"path":"never-split-the-difference/chapter-10.html","sha256":"6f169c1e187f5df1885c3285161804cfd66dcdd7a3ec1bb87eaf4b0c2ab185cd","type":"html"},{"bytes":125428,"path":"never-split-the-difference/chapter-2.html","sha256":"4005268367c4997a6cc6683e4f2474dd8833f239d3176bddfd97fa98c1396e2b","type":"html"},{"bytes":127214,"path":"never-split-the-difference/chapter-3.html","sha256":"3385a6c299d4aff55a7c6c700cadc1ff4d9baf965cbd0e7eb96a0f75d0d3295a","type":"html"},{"bytes":120374,"path":"never-split-the-difference/chapter-4.html","sha256":"7cde6d297ef74c4cd2d82a6d47c57f773e197410ee970405862c1a9186bc77b9","type":"html"},{"bytes":107610,"path":"never-split-the-difference/chapter-5.html","sha256":"2725838c3001f07be3b889adac97a63d12bee33d40714a808eb8c7ac1092e27d","type":"html"},{"bytes":130074,"path":"never-split-the-difference/chapter-6.html","sha256":"752f2e43961d3d0cde5c1f70808e15c7ff0d981e4d63b2faad5375d2702bac21","type":"html"},{"bytes":116312,"path":"never-split-the-difference/chapter-7.html","sha256":"1a359b3647d4b5db2425fb63a345a9a7695b0e95b65e99d4f88a795ee67d7539","type":"html"},{"bytes":124997,"path":"never-split-the-difference/chapter-8.html","sha256":"98779de3c8fd1f4efc041b1cbd6677ab24c83f74c78a3e1fea8b58dac7667549","type":"html"},{"bytes":125337,"path":"never-split-the-difference/chapter-9.html","sha256":"193bb31754e95c2ebfe8d99621bf612da2492d84f70b5792d7a4d4a48afa896b","type":"html"},{"bytes":106147,"path":"never-split-the-difference/contents.html","sha256":"c02a90425bdbbcda42754aa84b040ee9a179617c0cabd5df99f04479af2215ff","type":"html"},{"bytes":74039,"path":"never-split-the-difference/copyright.html","sha256":"1ee0046cb7d16a838892897af329219ba38a400bc2907e644addd00470600c54","type":"html"},{"bytes":73076,"path":"never-split-the-difference/credits.html","sha256":"10c7d06212e180b6855805ecfe2f3ae3552da46669b2aa7eed45a654fd275cee","type":"html"},{"bytes":73200,"path":"never-split-the-difference/dedication.html","sha256":"7fe5b07f417a1affe2f31c4981c52625f9e09615721f3dc74cac76dd703ef5c8","type":"html"},{"bytes":83748,"path":"never-split-the-difference/endnotes.html","sha256":"5e4ac11aafa029da7d5e43774bf20f8bb18897f3823f54665da2e1e066434796","type":"html"},{"bytes":73886,"path":"never-split-the-difference/front-matter.html","sha256":"2c383ddd3c3f68e5c04aad3c58e438655f70fbd3f0311a191d6cf6a33ae3b680","type":"html"},{"bytes":247383,"path":"never-split-the-difference/index.html","sha256":"95d86768dcfb23cbe0937e0ec5d84a1de89429e80301de7cabe2e51c54d99e80","type":"html"},{"bytes":77790,"path":"never-split-the-difference/notes.html","sha256":"f8d622904e02b6597224f62e1f619e1126546fff061bb27227dcbe9432a16e97","type":"html"},{"bytes":77820,"path":"never-split-the-difference/practice.html","sha256":"d3950093ecf9bda7167e736f7efc5534482532049761ac405ca2d9fbf00eee9c","type":"html"},{"bytes":73259,"path":"never-split-the-difference/publisher-ad.html","sha256":"cfca92dde78008fe9b47ee8dace6f9f8eb411118a4612f308eb406c49a62a8ea","type":"html"},{"bytes":80761,"path":"never-split-the-difference/reading-data.html","sha256":"4dea112b30179bab84949d057d81e9561e15af93d3c1404ae7ff708055bf3dc4","type":"html"},{"bytes":77829,"path":"never-split-the-difference/review.html","sha256":"910ca035720e4a5e71352ceab6fd36ca8db965abec2f7eb6d9be0d836b885dbd","type":"html"},{"bytes":794443,"path":"never-split-the-difference/search.html","sha256":"26ecadc52ec1df27372061e0a86b1b622e88478d05ca533e831a73c0a87a0f53","type":"html"},{"bytes":202574,"path":"never-split-the-difference/subject-index.html","sha256":"d378ccab5af7f81bc1b19239a8d778eeac2da10138ce4359c6cf4ad942e6f4ee","type":"html"},{"bytes":18377,"path":"shared/offline/offline-client.js","sha256":"b5b224d8ea90d54f85b3149ec048f30e7515a38fc66196dfe8a0069c3ad29b53","type":"script"},{"bytes":105897,"path":"shared/reader/reader-navigation.css","sha256":"ce3e9a381e22f6984738b3ce1783b763a6839f4b0e21a222253b66410e764b1a","type":"css"},{"bytes":65500,"path":"shared/reader/reader-navigation.js","sha256":"97817cf08461484a841fefc846f9d873078875e40a205255834dcb954060fe36","type":"script"},{"bytes":9017,"path":"shared/reader/reader-notes.css","sha256":"b4f520ee5c54186f75561c3cb0ead6fecd3a353db039b9d29d8bd562cade12db","type":"css"},{"bytes":28944,"path":"shared/reader/reader-notes.js","sha256":"86c0a0b887eab8a73b8a46da1f467cf7969831f9be877f4b79df521a66de654d","type":"script"},{"bytes":7520,"path":"shared/reader/reader-practice.css","sha256":"b69857c1f6307ee37b148cad868fac217269c5764ec34640c486065b0b520581","type":"css"},{"bytes":25914,"path":"shared/reader/reader-practice.js","sha256":"c3a9469f180111d2bab59031395ae1ed84fe3e011c1f370c95d50eb633c4532c","type":"script"},{"bytes":9973,"path":"shared/reader/reader-review.css","sha256":"2a793780d17f3c4abd3700da4832009f799aa948f6c1638ec3d22fba31a8eac2","type":"css"},{"bytes":30778,"path":"shared/reader/reader-review.js","sha256":"dbc8eddd319b46ad5384ad48a26ce0260372a3cb1ab837f6c055c86093b095ff","type":"script"},{"bytes":4439,"path":"shared/reader/reader-search.css","sha256":"72b096256082e882758423c085657aee191622846dea2885c6c5227e817fa4b1","type":"css"},{"bytes":18531,"path":"shared/reader/reader-search.js","sha256":"44de17ab4b80f4b41f0d41506348dea8620ccbaf51c173f8b2c7103d9c11fa93","type":"script"},{"bytes":28842,"path":"shared/reader/reader-store.js","sha256":"ecbf9470979a002012d55fe0297f4eb929e3b93679f2d2a4655e80a2c9ffdf88","type":"script"},{"bytes":21520,"path":"shared/reader/reader-study-store.js","sha256":"ea75693ed61bb97ae01073b9106a6dc18377839d06b7b36ecbb0f6f6dd8042b0","type":"script"},{"bytes":783,"path":"shared/reader/reader-theme.js","sha256":"f7652e7cb5fab1c7f0e079a461d30310b63b0dfbb957ab64a9385946319467b2","type":"script"},{"bytes":9585,"path":"shared/ui/site.css","sha256":"1090b5fb2ac39a0d40a1e5fa343afee72bdfe63fac84a36cffe258c958eba0a9","type":"css"},{"bytes":721,"path":"shared/ui/site.js","sha256":"f643d90f4e59365d5d10a6679ad9d56f72692b0dd10923f85a333fea76a15ab6","type":"script"}],"id":"never-split-the-difference","pageCount":29,"title":"掌控谈话","version":"5e4db8a41e4b535b14f9"}],"schema":1,"shell":[{"bytes":3299509,"path":"index.html","sha256":"f9fdabe9023c9406257bd6ca3fbfa6c9d85d04ebf3f9bcb963b58d2d8c4557e3","type":"html"},{"bytes":2714204,"path":"learn.html","sha256":"409b11d03f8fa1c32d555a35b587495b1840a41627c3c14f0b55e4e9673a6727","type":"html"},{"bytes":2714185,"path":"notes.html","sha256":"282c088fce351832c36676907caff0217d61f744006dd5192e46a772f0674487","type":"html"},{"bytes":2626084,"path":"offline.html","sha256":"73d787ecb42b2405e8bf1fa9cfaf9b17280b327c1155e2c6cd556a119d7a361c","type":"html"},{"bytes":10093,"path":"shared/offline/offline-client.css","sha256":"407c2ef8e736a4ac07e9de2097e315d4f5a02150de0532bfe07cc970758312a1","type":"css"},{"bytes":18377,"path":"shared/offline/offline-client.js","sha256":"b5b224d8ea90d54f85b3149ec048f30e7515a38fc66196dfe8a0069c3ad29b53","type":"script"},{"bytes":28842,"path":"shared/reader/reader-store.js","sha256":"ecbf9470979a002012d55fe0297f4eb929e3b93679f2d2a4655e80a2c9ffdf88","type":"script"},{"bytes":21520,"path":"shared/reader/reader-study-store.js","sha256":"ea75693ed61bb97ae01073b9106a6dc18377839d06b7b36ecbb0f6f6dd8042b0","type":"script"},{"bytes":20084,"path":"shared/shelf/bookshelf.css","sha256":"7b4ec4e23a501de2cd003f513a00d36ba22fbc79be0e374e13ae2443c876d26c","type":"css"},{"bytes":27017,"path":"shared/shelf/bookshelf.js","sha256":"6a34c4b8c44f5ddfdd2b77adcbab09927eb95b50e3734fd91ed1531fed17c04c","type":"script"},{"bytes":9585,"path":"shared/ui/site.css","sha256":"1090b5fb2ac39a0d40a1e5fa343afee72bdfe63fac84a36cffe258c958eba0a9","type":"css"},{"bytes":721,"path":"shared/ui/site.js","sha256":"f643d90f4e59365d5d10a6679ad9d56f72692b0dd10923f85a333fea76a15ab6","type":"script"}],"version":"66b80c3ddc6855c06635"};
const ROOT = new URL(self.registration.scope);
const PREFIX = 'reader-offline-v1:' + encodeURIComponent(ROOT.pathname) + ':';
const SHELL_CACHE = PREFIX + 'shell:' + MANIFEST.version;
const DATABASE = PREFIX + 'records';
const CHANNEL = 'reader-offline-v1';
const books = new Map(MANIFEST.books.map(book => [book.id, book]));
const jobs = new Map();
const LEASE_MS = 180000;
const urlFor = path => new URL(path, ROOT).href;
const shellPaths = new Set(MANIFEST.shell.map(file => file.path));
let databasePromise;

function database() {
  if (!databasePromise) databasePromise = new Promise((resolve, reject) => {
    const request = indexedDB.open(DATABASE, 1);
    request.onupgradeneeded = () => request.result.createObjectStore('books', { keyPath: 'id' });
    request.onsuccess = () => {
      request.result.onversionchange = () => { request.result.close(); databasePromise = null; };
      resolve(request.result);
    };
    request.onerror = () => { databasePromise = null; reject(request.error || new Error('无法打开离线记录')); };
    request.onblocked = () => reject(new Error('离线记录正在被旧页面占用，请关闭其他书架页面后重试。'));
  });
  return databasePromise;
}
async function readRecord(id) {
  const db = await database();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction('books', 'readonly');
    const request = transaction.objectStore('books').get(id);
    request.onsuccess = () => resolve(request.result || null);
    request.onerror = () => reject(request.error);
  });
}
async function operationLease(id, owner, action, kind = 'download') {
  const db = await database();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction('books', 'readwrite');
    const store = transaction.objectStore('books');
    let message = '', changed = false;
    const key = '__lock__:' + id;
    const runtime = store.get('__runtime__');
    runtime.onsuccess = () => {
      if (['acquire', 'renew'].includes(action) && runtime.result?.version !== MANIFEST.version) {
        message = '离线功能已经更新，请刷新管理页后重试。'; transaction.abort(); return;
      }
      const request = store.get(key);
      request.onsuccess = () => {
        const existing = request.result;
        const active = existing && existing.expiresAt > Date.now();
        if (action === 'acquire') {
          if (active) { message = '这本书正在其他页面保存或移除，请等待完成后再试。'; transaction.abort(); return; }
          store.put({ id: key, owner, kind, version: MANIFEST.version, expiresAt: Date.now() + LEASE_MS, cancelled: false }); changed = true;
        } else if (action === 'renew') {
          if (!active || existing.owner !== owner) { message = '当前离线操作已过期，请重新保存。'; transaction.abort(); return; }
          if (existing.cancelled) { message = '已取消保存，原有离线副本仍保留。'; transaction.abort(); return; }
          store.put({ ...existing, expiresAt: Date.now() + LEASE_MS }); changed = true;
        } else if (action === 'release' && existing?.owner === owner) {
          store.delete(key); changed = true;
        } else if (action === 'cancel' && active && existing.kind === 'download') {
          store.put({ ...existing, cancelled: true }); changed = true;
        }
      };
    };
    transaction.oncomplete = () => resolve(changed);
    transaction.onabort = transaction.onerror = () => reject(new Error(message || '无法确认离线操作状态，请检查浏览器存储后重试。'));
  });
}
async function writeRecord(record, checkRuntime = false, owner = '') {
  const db = await database();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction('books', 'readwrite');
    const store = transaction.objectStore('books');
    let message = '';
    if (checkRuntime) {
      const request = store.get('__runtime__');
      request.onsuccess = () => {
        if (request.result?.version !== MANIFEST.version) {
          message = '离线功能已经更新，请刷新管理页后重新保存。';
          transaction.abort();
        } else if (owner) {
          const lock = store.get('__lock__:' + record.id);
          lock.onsuccess = () => {
            if (lock.result?.owner !== owner || lock.result.expiresAt <= Date.now() || lock.result.cancelled) {
              message = lock.result?.cancelled ? '已取消保存，原有离线副本仍保留。' : '当前离线操作已过期，请重新保存。'; transaction.abort();
            } else store.put(record);
          };
        } else store.put(record);
      };
    } else store.put(record);
    transaction.oncomplete = () => resolve();
    transaction.onabort = transaction.onerror = () => reject(new Error(message || '未能保存离线记录，请检查浏览器存储空间后重试。'));
  });
}
async function deleteRecord(id, owner) {
  const db = await database();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction('books', 'readwrite');
    const store = transaction.objectStore('books');
    const runtime = store.get('__runtime__');
    let message = '';
    runtime.onsuccess = () => {
      const lock = store.get('__lock__:' + id);
      lock.onsuccess = () => {
        if (runtime.result?.version !== MANIFEST.version || lock.result?.owner !== owner || lock.result.expiresAt <= Date.now()) {
          message = '离线操作状态已变化，请刷新后重试移除。'; transaction.abort();
        } else store.delete(id);
      };
    };
    transaction.oncomplete = () => resolve();
    transaction.onabort = transaction.onerror = () => reject(new Error(message || '未能移除离线记录。'));
  });
}
function safePath(path, directory) {
  return typeof path === 'string' && !/[?#\\]/.test(path) && !path.startsWith('/')
    && !path.split('/').some(part => part === '..' || part === '.')
    && path.startsWith(directory + '/') && path.endsWith('.html');
}
function resourceKind(path) {
  if (/\.html?$/.test(path)) return 'html';
  if (/\.css$/.test(path)) return 'css';
  if (/\.js$/.test(path)) return 'script';
  if (/\.(?:woff2?|ttf|otf)$/.test(path)) return 'font';
  if (/\.(?:png|jpe?g|gif|webp|avif|svg|ico)$/.test(path)) return 'media';
  return null;
}
function safeResource(file, directory) {
  const path = file?.path;
  if (typeof path !== 'string' || /[?#\\]/.test(path) || path.startsWith('/')
      || path.split('/').some(part => !part || part === '..' || part === '.')) return false;
  const kind = resourceKind(path);
  if (!kind || (file.type && file.type !== kind) || !Number.isSafeInteger(file.bytes) || file.bytes < 0
      || !/^[a-f0-9]{64}$/.test(file.sha256)) return false;
  if (kind === 'html') return directory ? safePath(path, directory) : shellPaths.has(path);
  return path.startsWith('shared/') || Boolean(directory && path.startsWith(directory + '/'));
}
function validRecord(record, book) {
  return record && record.id === book.id && typeof record.cacheName === 'string'
    && record.cacheName.startsWith(PREFIX + 'book:' + book.id + ':')
    && Array.isArray(record.files) && record.files.length > 0
    && record.files.every(file => safeResource(file, book.directory))
    && record.files.some(file => safePath(file.path, book.directory))
    && new Set(record.files.map(file => file.path)).size === record.files.length;
}
function relativePath(input) {
  const url = new URL(input);
  if (url.origin !== ROOT.origin || !url.pathname.startsWith(ROOT.pathname)) return null;
  let path;
  try { path = decodeURIComponent(url.pathname.slice(ROOT.pathname.length)); } catch (_) { return null; }
  if (path.includes('\\') || path.split('/').some(part => part === '..')) return null;
  if (MANIFEST.books.some(book => path === book.directory)) path += '/';
  if (!path || path.endsWith('/')) path += 'index.html';
  return path;
}
async function sha256(buffer) {
  const digest = await crypto.subtle.digest('SHA-256', buffer);
  return Array.from(new Uint8Array(digest), value => value.toString(16).padStart(2, '0')).join('');
}
async function verifiedResponse(file, signal) {
  const url = urlFor(file.path);
  const controller = new AbortController();
  let timedOut = false;
  const abort = () => controller.abort();
  signal?.addEventListener('abort', abort, { once: true });
  if (signal?.aborted) controller.abort();
  const timeout = setTimeout(() => { timedOut = true; controller.abort(); }, 30000);
  let response, buffer;
  try {
    response = await fetch(url, { cache: 'no-store', credentials: 'same-origin', redirect: 'error', signal: controller.signal });
    buffer = await response.arrayBuffer();
  } catch (error) { if (timedOut) throw new Error('下载超时，请检查网络后重试。'); throw error; }
  finally { clearTimeout(timeout); signal?.removeEventListener('abort', abort); }
  const kind = resourceKind(file.path);
  const mime = (response.headers.get('content-type') || '').toLowerCase().split(';')[0].trim();
  const validMime = kind === 'html' ? mime === 'text/html'
    : kind === 'css' ? mime === 'text/css'
    : kind === 'script' ? /^(?:text|application)\/(?:javascript|ecmascript)$/.test(mime)
    : kind === 'media' ? mime.startsWith('image/')
    : kind === 'font' ? /^(?:font\/|application\/(?:font|x-font|vnd\.ms-fontobject|octet-stream))/.test(mime) : false;
  if (!response.ok || response.status !== 200 || response.redirected || !validMime) {
    throw new Error('页面或阅读资源未能正常下载，请联网后重试。');
  }
  if (buffer.byteLength !== file.bytes || await sha256(buffer) !== file.sha256) {
    throw new Error('网站内容已更新，请先检查更新，再重新保存离线副本。');
  }
  const headers = new Headers(response.headers);
  headers.delete('content-encoding');
  headers.delete('content-length');
  headers.set('x-reader-content-sha256', file.sha256);
  return new Response(buffer, { status: 200, headers });
}
async function installShell() {
  const cache = await caches.open(SHELL_CACHE);
  try {
    for (const file of MANIFEST.shell) await cache.put(urlFor(file.path), await verifiedResponse(file));
  } catch (error) {
    await caches.delete(SHELL_CACHE);
    throw error;
  }
}
self.addEventListener('install', event => {
  // A failed update leaves the existing active worker and its complete book copies.
  event.waitUntil(installShell());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const previous = await readRecord('__runtime__');
    await writeRecord({ id: '__runtime__', version: MANIFEST.version });
    await self.clients.claim();
    // Keep the preceding shell for navigations that the old worker is finishing.
    // Live documents can also pin older copies, even after this worker restarts.
    try {
      const pinned = await liveCacheNames();
      pinned.add(SHELL_CACHE);
      if (previous?.version) pinned.add(PREFIX + 'shell:' + previous.version);
      const keys = await caches.keys();
      await Promise.all(keys.filter(name => name.startsWith(PREFIX + 'shell:') && !pinned.has(name)).map(name => caches.delete(name)));
      await pruneClientBindings();
    } catch (_) { /* Uncertain client state must not remove a usable copy. */ }
  })());
});
async function bookStatus(book) {
  const record = await readRecord(book.id);
  const operation = await readRecord('__lock__:' + book.id);
  const valid = validRecord(record, book);
  let available = 0;
  if (valid && (await caches.keys()).includes(record.cacheName)) {
    const cache = await caches.open(record.cacheName);
    for (const file of record.files) {
      const response = await cache.match(urlFor(file.path));
      if (response?.ok && response.headers.get('x-reader-content-sha256') === file.sha256) available += 1;
    }
  }
  return {
    id: book.id, version: book.version, total: book.files.length, pageCount: book.pageCount, bytes: book.bytes,
    savedVersion: valid ? record.version : null, savedAt: valid ? record.savedAt : 0,
    savedTotal: valid ? record.files.length : 0,
    savedPageCount: valid ? record.files.filter(file => resourceKind(file.path) === 'html').length : 0, available,
    complete: Boolean(valid && available === record.files.length),
    current: Boolean(valid && record.version === book.version && available === record.files.length),
    downloading: Boolean(operation && operation.expiresAt > Date.now() && operation.kind === 'download'),
    removing: Boolean(operation && operation.expiresAt > Date.now() && operation.kind === 'remove')
  };
}
async function downloadBook(book, port) {
  if (jobs.has(book.id)) throw new Error('这本书正在保存，请等待完成，或先取消当前下载。');
  const controller = new AbortController();
  const owner = Date.now() + '-' + Math.random().toString(36).slice(2);
  const name = PREFIX + 'book:' + book.id + ':' + book.version + ':' + owner;
  const job = { controller, name, cancelled: false, kind: 'download' };
  jobs.set(book.id, job);
  let previous;
  let committed = false;
  let locked = false;
  try {
    await operationLease(book.id, owner, 'acquire'); locked = true;
    previous = await readRecord(book.id);
    const cache = await caches.open(name);
    for (let index = 0; index < book.files.length; index += 1) {
      if (job.cancelled) throw new Error('已取消保存，原有离线副本仍保留。');
      const file = book.files[index];
      await operationLease(book.id, owner, 'renew');
      await cache.put(urlFor(file.path), await verifiedResponse(file, controller.signal));
      port.postMessage({ type: 'progress', bookId: book.id, done: index + 1, total: book.files.length });
    }
    if (job.cancelled) throw new Error('已取消保存，原有离线副本仍保留。');
    await writeRecord({ id: book.id, version: book.version, cacheName: name, files: book.files,
      savedAt: Date.now(), bytes: book.bytes }, true, owner);
    committed = true;
    // Retain the previous complete copy for in-flight navigations. A later save
    // can collect older copies only after checking all live client bindings.
    await cleanupBookCopies(book, [name, validRecord(previous, book) ? previous.cacheName : '']).catch(() => {});
    return bookStatus(book);
  } catch (error) {
    if (!committed) await caches.delete(name).catch(() => {});
    if (job.cancelled || error.name === 'AbortError') throw new Error('已取消保存，原有离线副本仍保留。');
    if (error.name === 'QuotaExceededError') throw new Error('浏览器存储空间不足。请移除不需要的离线副本后重试，原有副本未被替换。');
    throw error;
  } finally { jobs.delete(book.id); if (locked) await operationLease(book.id, owner, 'release').catch(() => {}); }
}
async function removeBook(book) {
  if (jobs.has(book.id)) throw new Error('请先取消当前下载，等下载停止后再移除。');
  const owner = Date.now() + '-' + Math.random().toString(36).slice(2);
  jobs.set(book.id, { kind: 'remove' });
  let locked = false;
  try {
    await operationLease(book.id, owner, 'acquire', 'remove'); locked = true;
    const keys = await caches.keys();
    await deleteRecord(book.id, owner);
    await Promise.all(keys.filter(name => name.startsWith(PREFIX + 'book:' + book.id + ':')).map(name => caches.delete(name)));
    return await bookStatus(book);
  } finally { jobs.delete(book.id); if (locked) await operationLease(book.id, owner, 'release').catch(() => {}); }
}
self.addEventListener('message', event => {
  const message = event.data;
  const port = event.ports?.[0];
  if (message?.channel !== CHANNEL || !port || !event.source?.url || relativePath(event.source.url) === null) return;
  event.waitUntil((async () => {
    try {
      let result;
      const book = books.get(message.bookId);
      if (message.action === 'status') {
        result = { version: MANIFEST.version, books: await Promise.all(MANIFEST.books.map(bookStatus)) };
      } else if (message.action === 'activate') {
        await self.skipWaiting();
        result = { version: MANIFEST.version };
      } else {
        if (!book) throw new Error('这本书尚未提供离线版本。');
        if (message.action === 'download') result = await downloadBook(book, port);
        else if (message.action === 'remove') result = await removeBook(book);
        else if (message.action === 'cancel') {
          const job = jobs.get(book.id);
          const cancelled = await operationLease(book.id, '', 'cancel');
          if (job?.kind === 'download') { job.cancelled = true; job.controller.abort(); }
          result = { cancelled };
        } else throw new Error('无法识别这个离线操作。');
      }
      port.postMessage({ type: 'done', result });
    } catch (error) {
      port.postMessage({ type: 'error', message: error.message || '离线操作未完成，请联网后重试。' });
    }
  })());
});
async function cachedNavigation(path) {
  if (shellPaths.has(path)) {
    const response = await cachedResource(SHELL_CACHE, MANIFEST.shell, path);
    return response ? { response, cacheName: SHELL_CACHE, files: MANIFEST.shell, bookId: null } : null;
  }
  const book = MANIFEST.books.find(book => safePath(path, book.directory));
  if (!book) return null;
  const record = await readRecord(book.id);
  if (!validRecord(record, book) || !record.files.some(file => file.path === path)) return null;
  const response = await cachedResource(record.cacheName, record.files, path);
  return response ? { response, cacheName: record.cacheName, files: record.files, bookId: book.id } : null;
}
async function cachedResource(cacheName, files, path) {
  const file = files.find(file => file.path === path);
  if (!file) return null;
  const response = await (await caches.open(cacheName)).match(urlFor(path));
  return response?.ok && response.headers.get('x-reader-content-sha256') === file.sha256 ? response : null;
}
async function bindClient(clientId, copy) {
  if (!clientId) throw new Error('无法确认离线页面的资源版本。');
  await writeRecord({ id: '__client__:' + clientId, cacheName: copy.cacheName,
    bookId: copy.bookId, files: copy.files, savedAt: Date.now() });
}
async function clearClientBinding(clientId) {
  if (!clientId) return;
  const db = await database();
  await new Promise((resolve, reject) => {
    const transaction = db.transaction('books', 'readwrite');
    transaction.objectStore('books').delete('__client__:' + clientId);
    transaction.oncomplete = resolve;
    transaction.onabort = transaction.onerror = () => reject(new Error('无法确认页面的资源版本。'));
  });
}
function validBinding(record) {
  if (!record || typeof record.cacheName !== 'string' || !Array.isArray(record.files) || !record.files.length) return false;
  const book = record.bookId ? books.get(record.bookId) : null;
  if (record.bookId && !book) return false;
  const prefix = book ? PREFIX + 'book:' + book.id + ':' : PREFIX + 'shell:';
  return record.cacheName.startsWith(prefix) && record.files.every(file => safeResource(file, book?.directory));
}
async function liveCacheNames() {
  const clients = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
  const records = await Promise.all(clients.map(client => readRecord('__client__:' + client.id)));
  return new Set(records.filter(validBinding).map(record => record.cacheName));
}
async function cleanupBookCopies(book, retained) {
  const pinned = await liveCacheNames();
  retained.forEach(name => pinned.add(name));
  const keys = await caches.keys();
  await Promise.all(keys.filter(name => name.startsWith(PREFIX + 'book:' + book.id + ':') && !pinned.has(name)).map(name => caches.delete(name)));
  await pruneClientBindings();
}
async function pruneClientBindings() {
  const clients = new Set((await self.clients.matchAll({ type: 'window', includeUncontrolled: true })).map(client => '__client__:' + client.id));
  const db = await database();
  await new Promise((resolve, reject) => {
    const transaction = db.transaction('books', 'readwrite');
    const request = transaction.objectStore('books').openCursor();
    request.onsuccess = () => {
      const cursor = request.result;
      if (!cursor) return;
      const record = cursor.value;
      // Recently created navigation clients may not yet appear in matchAll().
      if (record.id.startsWith('__client__:') && !clients.has(record.id) && record.savedAt < Date.now() - 86400000) cursor.delete();
      cursor.continue();
    };
    transaction.oncomplete = resolve;
    transaction.onabort = transaction.onerror = reject;
  });
}
function resourceUnavailable() {
  return new Response('This resource is unavailable in the saved page version.', { status: 503,
    headers: { 'Content-Type': 'text/plain;charset=utf-8', 'X-Content-Type-Options': 'nosniff', 'Cache-Control': 'no-store' } });
}
async function pageResource(event, path) {
  try {
    const binding = event.clientId ? await readRecord('__client__:' + event.clientId) : null;
    if (binding) {
      if (!validBinding(binding)) return resourceUnavailable();
      // A saved HTML document always receives its own assets, including when
      // another book has a newer copy of the same stable shared URL.
      return await cachedResource(binding.cacheName, binding.files, path) || resourceUnavailable();
    }
    // A network HTML document must not silently combine with an older book's
    // assets. The browser can use its HTTP cache; SW book caches are not mixed.
    return await fetch(event.request);
  } catch (_) { return resourceUnavailable(); }
}
function unavailable() {
  const root = ROOT.href.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
  return new Response('<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>此页尚未保存 · 我的书架</title><style>body{margin:0;background:#f4f5f5;color:#263746;font:16px/1.8 system-ui,sans-serif}main{max-width:560px;margin:12vh auto;padding:28px}h1{font-size:25px}p{color:#637381}a{display:inline-block;margin:12px 18px 0 0;color:#315e88}a:focus-visible{outline:3px solid #8aaecf}</style><main data-offline-fallback><h1>这页尚未保存到离线副本</h1><p>当前无法取得网页。联网后，在“离线阅读”中保存整本书，就能在断网时继续打开章节、搜索和阅读记录。</p><a href="' + root + 'offline.html">查看离线阅读</a><a href="' + root + 'index.html">返回书架</a></main></html>', { status: 503, headers: { 'Content-Type': 'text/html;charset=utf-8', 'Cache-Control': 'no-store' } });
}
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const path = relativePath(event.request.url);
  if (path === null) return;
  if (event.request.mode !== 'navigate') {
    if (resourceKind(path) && resourceKind(path) !== 'html') event.respondWith(pageResource(event, path));
    return;
  }
  if (!path.endsWith('.html')) return;
  event.respondWith((async () => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4000);
    try {
      const response = await fetch(event.request, { signal: controller.signal });
      if (response.status < 500) {
        await clearClientBinding(event.resultingClientId);
        return response;
      }
    } catch (_) { /* Network failures fall back only to an explicitly saved copy. */ }
    finally { clearTimeout(timeout); }
    try {
      const copy = await cachedNavigation(path);
      if (!copy) return unavailable();
      // Old self-contained copies remain readable. New pages bind their shared
      // assets before the browser can start issuing subresource requests.
      if (copy.files.some(file => resourceKind(file.path) !== 'html')) await bindClient(event.resultingClientId, copy);
      return copy.response;
    }
    catch (_) { return unavailable(); }
  })());
});
