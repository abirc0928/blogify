# Next.js 14 Blog Application (Assignment)

The main goal of this project is to build a fully functional Next.js 14 blog application that dynamically renders blog content directly from a local data.json file, without using any API or network requests.
All pages, including the home page and blog details page, are server-side rendered, ensuring fast loading and proper SEO.
The application supports category-based filtering, date sorting, and dynamic routing for individual blogs, with each blog’s description rendered safely using dangerouslySetInnerHTML.
If a blog URL does not match any entry, the application displays a clear Not Found message.
Users can select multiple categories at once, and all filtering and sorting are handled on the server side, providing a smooth and consistent experience.

All pages are **server-side rendered**, including filtering and sorting logic.

---

## Live Demo

Check out the live version of the blog application here:  
[Blogify Live Site](https://blogsite-blogify.netlify.app/blog)

---

##  Features

- Built with **Next.js 14** and **Tailwind CSS**
- No TypeScript used (JavaScript only)
- Blog data loaded from a local `data.json` file
- No API calls or external data fetching
- Fully **server-side rendered** pages
- Dynamic blog details page using slug generated from blog title
- Category-based filtering with toggle support
- Multiple category selection supported
- Date-based sorting
- Proper handling of invalid blog URLs (Not Found message)

---

## Project Structure

```
├── app
│ ├── blog
│ │ └── [slug]
│ │ └── page.js # Dynamic blog details page
│ ├── page.js # Home page
│ └── layout.js # Root layout
├── data
│ └── data.json # Blog data file
├── components
│ └── (Reusable UI components)
├── public # Public assets
├── styles # Tailwind CSS styles
└── README.md
```

---

## Home Page

- Blogs are loaded from `data.json` and displayed as a list of cards
- Each blog card shows:
  - Title
  - Date
  - Category
- Blogs are rendered using **server-side rendering**
- If no category is selected, all blogs are shown

### Category Filtering

- Section title: **“Discover more of what matters to you”**
- Category buttons work as toggles
- Users can select multiple categories at the same time
- Clicking an active category again will deactivate it
- If categories are selected, only matching blogs are displayed
- Filtering is handled completely on the **server side**

### Sorting

- Blogs can be sorted **only by date**
- Sorting works together with category filtering
- If categories are active, only filtered blogs are sorted
- Sorting logic is handled on the **server side**

---

## Blog Details Page

- Route format:
/blog/{BLOG-TITLE}

Example: /blog/how-to-evaluate-machine-learning-models-effectively

- Slug is generated manually from the blog title
- Blog content is fetched by looping through `data.json`
- Blog description is rendered using:
```js
dangerouslySetInnerHTML
