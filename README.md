# Sovereign Fronts Docs

Documentation site built with Jekyll and the [Jekyll VitePress Theme](https://jekyll-vitepress.dev/).

## Requirements

- Ruby 3.3+
- Bundler

## Run locally

```sh
bundle install
bundle exec jekyll serve --livereload
```

Open http://127.0.0.1:4000.

## Build

```sh
bundle exec jekyll build
```

The site is built at the repository root and published at `https://docs.sovereign-fronts.com/`.
The existing `CNAME` file is retained.
