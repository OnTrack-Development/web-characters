# Web Characters

Cartoon people, animals and scenes for any web page. One JavaScript file, no libraries, nothing loaded from outside. Speaks Egyptian Arabic and English.

![A translator, a chef, a doctor, their friends, a few animals and an alien in a garden](preview.png)

**[Try the generator](https://ontrack-development.github.io/web-characters/)** · [Example](https://ontrack-development.github.io/web-characters/example.html) · [بالعربي](#بالعربي)

**Open to everyone.** Fork it, change it and use it in your own work, no need to ask. Ideas and changes are welcome here too: see [Join in](#join-in).

## What is in it

- 28 named characters in three groups (our crew, translation, jobs and services), and random people made from a number
- Cats, dogs, sheep, ducks and aliens
- 23 ready scenes, from small talk to a flying saucer, and a scene you write yourself, step by step
- A generator page: pick the people, the scene and the look, and watch it change while it plays
- Visitors can pick the characters up and throw them

## Use it

Copy `characters.js` next to your page:

```html
<div id="scene" style="height: 420px"></div>
<script src="characters.js"></script>
<script>
  Characters.mount("#scene", {
    lang: "en",
    people: ["translator", "tourist", { role: "chef", name: "Sam", shirt: "#c81d24" }],
    animals: { cat: 2 },
    scenes: ["tourist", "chat", "party"],
    place: "street"
  });
</script>
```

Change it while it plays. The scene does not start again:

```js
const scene = Characters.mount("#scene", { people: ["abdo"], lang: "en" });
scene.update({ people: ["abdo", "chef"], animals: { dog: 1 } });
scene.play("party");
scene.pause();
scene.resume();
scene.destroy();
```

If your site does not allow scripts inside the page, put the settings in the tag:

```html
<div style="height: 420px" data-characters='{"lang":"en","people":["doctor","courier"],"scenes":["chat"]}'></div>
<script src="characters.js"></script>
```

## Make the settings without code

Open the [generator](https://ontrack-development.github.io/web-characters/), or download the repository and open `index.html` with a double click. When you like the scene, copy the code or download it as one ready page. The generator and `guide.html` (every setting, scene, character and part) are in Arabic.

## Good to know

- The scene rests when it is off the screen, and shows a still picture with a play button to visitors who asked for less motion.
- Sound is off at first. A browser plays it only after a click or a tap.
- Tested in Chrome. If something is wrong in another browser, please open an issue.

## Files

| File | For |
| --- | --- |
| `characters.js` | The only file your site needs |
| `index.html`, `generator.js`, `generator.css` | The generator |
| `example.html` | Two scenes in an ordinary page |
| `guide.html` | The full guide, in Arabic |
| `fonts`, `fonts.css`, `logo.svg` | Used by the pages above, not by the scene |

## Join in

- **Make it yours:** fork it, build on it, use it in any project, free or paid.
- **Have an idea?** [Tell us](https://github.com/OnTrack-Development/web-characters/issues/new?template=idea.yml), in Arabic or English. You do not need to write code.
- **Made something?** Open a pull request with it: a character, a scene, a fix, another language. [CONTRIBUTING.md](CONTRIBUTING.md) says where everything is.

## License

[MIT](LICENSE): free to use, change and sell with, for anyone. Keep the licence line inside `characters.js`.

The Cairo and Geist fonts have their own licence, the SIL Open Font License ([Cairo](fonts/OFL-cairo.txt), [Geist](fonts/OFL-geist.txt)). The OnTrack name and logo are not part of the MIT licence: if you publish your own version of the generator, please use your own logo.

## بالعربي

<div dir="rtl">

شخصيات كرتون وحيوانات ومشاهد لأي صفحة ويب. ملف JavaScript واحد، من غير مكتبات، وبيتكلموا مصري وإنجليزي.

**[جرّب المولّد من هنا](https://ontrack-development.github.io/web-characters/)** من غير ما تنزّل حاجة. ولو عاوزه على جهازك:

1. نزّل الريبو من زرار Code ثم Download ZIP، وفك الضغط.
2. افتح `index.html` بدوستين، واختار الشخصيات والسيناريو والشكل.
3. دوس «خد الكود»، وارفع `characters.js` جنب صفحتك، والصق الكود في مكانه.

كل الإعدادات والسيناريوهات والشخصيات مشروحة في `guide.html`.

**المشروع مفتوح لأي حد:**

- اعمل له فورك وخده وطوّره واشتغل بيه عادي، من غير ما تستأذن.
- عندك فكرة؟ [اعرضها هنا](https://github.com/OnTrack-Development/web-characters/issues/new?template=idea.yml)، ومش لازم تكون مبرمج.
- عملت شخصية أو سيناريو أو صلّحت حاجة؟ ابعتها Pull Request، والتفاصيل في [CONTRIBUTING.md](CONTRIBUTING.md#بالعربي).

**الترخيص:** MIT، يعني مجاني لأي حد، يستخدمه ويعدّل فيه ويحطّه في شغل بفلوس. سيب بس سطر الترخيص جوّه `characters.js`. الخطوط ليها رخصة OFL، واسم OnTrack وشعارها مش داخلين في الترخيص.

</div>
