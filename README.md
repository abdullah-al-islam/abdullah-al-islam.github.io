# Abdullah Al Islam | Academic portfolio

Open **index.html** in a browser to preview the site. Keep all folders together. No installation or build step is needed. Enable JavaScript to display the editable content.

## Publish on GitHub Pages

1. Keep your old ZIP as a backup. Extract the new ZIP on your computer.
2. In your existing website repository, create a branch for the redesign. On that branch remove the old website files, including the differently capitalised HTML copies and old portraits. Keep any custom domain file or unrelated configuration. Uploading alone leaves old files behind.
3. Use **Add file → Upload files** and drag in the extracted contents. At the repository root you should see index.html, README.md, assets, content and documents. Do not upload the ZIP or an enclosing folder.
4. Commit, review the changes and merge the branch into main. If Pages already publishes from main at the root, leave it as it is. Otherwise choose **Settings → Pages → Deploy from a branch → main → / (root)** and save.
5. Open the URL shown in Pages after deployment. Check the portrait, mobile menu and contact links.

## Routine changes

| Task | File |
| --- | --- |
| Edit the biography, research questions or public contact details | content/profile.js |
| Update education, papers, teaching, chambers or section order | content/sections.js |
| Replace the portrait | assets/profile.webp |
| Change colours or photo framing | assets/style.css |
| Change the browser title or search description | index.html |

Use the pencil icon on GitHub, edit and commit. Keep quotes, brackets and commas. Use a backslash before a double quote inside a string. If a change breaks the page, restore the previous file from its history. Changes on main are public. Never upload confidential case files, student information or private drafts, even if a section is hidden.

## Add a teaching document

1. Upload lecture-01.pdf to documents/teaching/. Use lowercase filenames with hyphens. The spelling and capitalisation must match.
2. Open content/sections.js and find the teaching section. Remove the two leading slashes from the example inside items and edit it. For example,

```js
{ title: "Introduction to law", text: "Week 1", label: "Lecture", url: "documents/teaching/lecture-01.pdf" },
```

3. Commit. The Teaching heading and menu link appear automatically. Copy the line for each additional document. Uploading a file alone does not list it.
4. For a paper, follow the same steps under publications or supply an https DOI link. For chambers, enter the public name, address and hours. Omit the url field if you have no link. Remove all items to hide a section. Remove emptyMessage as well if present.

## Add a completely new section

Paste this block before the final closing square bracket in content/sections.js. Replace the example text. Each id must be unique, start with a letter and use lowercase letters, digits and hyphens. Avoid existing page IDs such as top, about, research and contact.

```js
{
  id: "talks",
  title: "Conference presentations",
  menu: "Talks",
  items: [
    { title: "Presentation title", text: "Event and location", label: "Year", url: "documents/talks/slides.pdf" },
  ],
},
```

Create documents/talks/ by uploading the folder with slides.pdf. For a text-only entry, omit the url and skip the folder. The menu follows the order of sections.

## Design

The original portrait remains unchanged. CSS creates the circle and zoom. For an already cropped square headshot, set the #photo transform and clip-path to none. The bundled DM Sans and Lora fonts have licence files in assets/fonts.
