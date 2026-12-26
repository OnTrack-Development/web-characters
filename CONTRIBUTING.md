# Contributing

[بالعربي](#بالعربي)

This project is open to everyone. You do not need to ask first, and you do not need to be a programmer: an idea in two lines is a contribution.

## Take it and make it yours

Fork it, change anything, use it in your own work, sell with it, or build a different project on top of it. The [MIT licence](LICENSE) allows all of that. Keep the licence line inside `characters.js`, and use your own logo in place of ours.

## Send something back

- **An idea:** [tell us about it](https://github.com/OnTrack-Development/web-characters/issues/new?template=idea.yml). Arabic or English, both are fine.
- **Something is broken:** [report it](https://github.com/OnTrack-Development/web-characters/issues/new?template=problem.yml).
- **A change you made:** fork the repository, make the change, and open a pull request. We read it, and add it if it fits.

Good things to start with: a new character, a new animal, a new scene, better lines, another language, a test on a phone or in Firefox or Safari.

## Where things are

There is nothing to install or build. Edit `characters.js`, open `index.html` with a double click, and you see your change.

| Part of `characters.js` | What is in it |
| --- | --- |
| 1. Drawings | Bodies, hair, faces, clothes, tools, animals and buildings, as SVG |
| 2. Characters | The named people and their groups (`ROLES`, `PACKS`) |
| 3. What they say | The lines, in Arabic and English (`SAY`), and the list of scenes (`SCENES`) |
| 4. Styles | The CSS and the places behind them (`PLACES`) |
| 5. The engine | Walking, falling, dragging, speech bubbles |
| 6. The scenes | What happens in every scene |
| 7. What the page sees | `Characters.mount` and the rest of the public functions |

You can also add characters without touching this file, with `Characters.addRole` and `Characters.addPack`. `guide.html` shows how.

## Before you open a pull request

1. Play your change in the generator, on a wide screen and on a narrow one, and look at the browser console: no errors.
2. Write every line people say in Arabic and in English. If you know only one of them, say so in the pull request and we will help with the other.
3. Send only what you made yourself or are allowed to share.

## What we do not add here

- Flags, emblems or symbols of any country, army, religion or party, in a drawing or in a line
- Blood, insults, or jokes about a group of people
- Real people or characters that belong to someone else
- Libraries, or anything loaded from outside

What you send is shared under the same MIT licence as the rest of the project.

## بالعربي

<div dir="rtl">

المشروع مفتوح لأي حد. مش محتاج تستأذن، ومش لازم تكون مبرمج: فكرة في سطرين تعتبر مشاركة.

**خده وطوّره لنفسك:** اعمل فورك، وغيّر اللي إنت عايزه، واستخدمه في شغلك، وبيع بيه، أو ابني عليه مشروع تاني خالص. المطلوب بس تسيب سطر الترخيص جوّه `characters.js`، وتحط شعارك مكان شعارنا.

**شارك معانا هنا:**

- عندك فكرة؟ [اكتبها لنا](https://github.com/OnTrack-Development/web-characters/issues/new?template=idea.yml)، بالعربي أو بالإنجليزي.
- فيه حاجة مش شغّالة؟ [قول لنا](https://github.com/OnTrack-Development/web-characters/issues/new?template=problem.yml).
- عملت تعديل؟ اعمل فورك، وعدّل، وافتح Pull Request. بنراجعه، ولو مناسب بنضيفه.

**ابدأ بإيه؟** شخصية جديدة، حيوان، سيناريو، كلام أحسن، لغة تانية، أو تجربة على موبايل أو على Firefox وSafari.

**قبل ما تبعت:** جرّب تعديلك في `index.html` على شاشة واسعة وشاشة ضيقة، واكتب الكلام عربي وإنجليزي. لو تعرف لغة واحدة بس، قول لنا وإحنا نساعدك في التانية.

**اللي ما بنضيفوش هنا:** أعلام أو شعارات أو رموز لأي دولة أو جيش أو دين أو حزب، والدم والشتيمة والتريقة على ناس، والشخصيات الحقيقية أو اللي ليها أصحاب، وأي مكتبة أو حاجة بتتحمّل من بره.

اللي بتبعته بيتنشر بنفس رخصة MIT بتاعة المشروع.

</div>
