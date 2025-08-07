Skip to content
 
Search Gists
Search...
All gists
Back to GitHub
@Johanod
Johanod/projecthqhq.js Secret
Created 10 minutes ago
Code
Revisions
1
Clone this repository at &lt;script src=&quot;https://gist.github.com/Johanod/a772f45f350268e41250a3900362d098.js&quot;&gt;&lt;/script&gt;
<script src="https://gist.github.com/Johanod/a772f45f350268e41250a3900362d098.js"></script>
projecthqhq.js
// Busca livros no pt.z-lib.fm
function getMangaList(search) {
  const url = "https://pt.z-lib.fm/s/" + encodeURIComponent(search);
  return fetch(url)
    .then(response => response.text())
    .then(html => {
      const parser = new DOMParser();
      const doc = parser.parseFromString(html, 'text/html');
      const items = [...doc.querySelectorAll('.resItemBox')];
      return items.map(item => {
        const title = item.querySelector('.bookDetailsBox a[itemprop="name"]')?.textContent.trim() || "Sem título";
        const cover = item.querySelector('img')?.src || "";
        const link = item.querySelector('.bookDetailsBox a[itemprop="name"]')?.href || "";
        return { title, cover, url: link };
      });
    });
}

// Cria "capítulo" único que é o link para o livro
function getChapterList(mangaUrl) {
  return Promise.resolve([
    {
      title: "Abrir página do livro",
      url: mangaUrl
    }
  ]);
}

// Retorna lista de páginas (vai abrir link externo)
function getPageList(chapterUrl) {
  return Promise.resolve([
    {
      url: chapterUrl,
      type: "external" // abre no navegador
    }
  ]);
}
@Johanod
Comment
 
Leave a comment
 
Footer
© 2025 GitHub, Inc.
Footer navigation
Terms
Privacy
Security
Status
Docs
Contact
Manage cookies
Do not share my personal information
projecthqhq.js