---
title: "How RAG works (retrieval-augmented generation)"
slug: "rag-basics"
tech: "AI"
level: "Intermediate"
date: "2026-12-11"
tags: ["ai", "rag", "embeddings", "chatbot"]
summary: "The idea behind my support chatbot: index a site's content, find the relevant parts for each question, and let the AI answer only from them."
---

## What it is

A language model alone doesn't know a website's shipping policy or prices, and may invent an answer. **RAG** fixes that: first *retrieve* the relevant pieces of your own content, then let the model *generate* an answer from those pieces only.

## The pipeline

| Step | What happens |
|---|---|
| 1. Collect | Crawl or export the site's pages, FAQs and docs |
| 2. Chunk | Split text into pieces of a few paragraphs, with a small overlap |
| 3. Embed | Turn each chunk into a vector (a list of numbers) with an embedding model |
| 4. Store | Save chunks and vectors (MySQL/JSON for small sites, a vector database or pgvector for large) |
| 5. Retrieve | Embed the visitor's question, find the most similar chunks |
| 6. Generate | Send the question plus those chunks to the model, with strict instructions |

## Finding similar chunks

For a small site, comparing vectors in PHP is fast enough:

```php app/Support/Similarity.php
function cosine(array $a, array $b): float
{
    $dot = $na = $nb = 0.0;
    foreach ($a as $i => $v) {
        $dot += $v * $b[$i];
        $na  += $v * $v;
        $nb  += $b[$i] * $b[$i];
    }
    return $dot / (sqrt($na) * sqrt($nb));
}

// score every chunk against the question and keep the best 4
$top = collect($chunks)
    ->map(fn ($c) => [$c, cosine($questionVector, $c->embedding)])
    ->sortByDesc(fn ($pair) => $pair[1])
    ->take(4);
```

## The prompt

```text prompt
You are the support assistant for this website.
Answer using ONLY the context below.
If the answer is not in the context, say you don't know and suggest contacting support.

Context:
{top chunks, each with its page URL}

Question: {visitor question}
```

## Common problems

| Problem | Fix |
|---|---|
| Makes things up | Stricter prompt, fewer but better chunks, show the source link with each answer |
| Outdated answers | Re-index pages when the content changes |
| Misses obvious answers | Chunks too big or too small; try a few hundred words with overlap |
| Slow or expensive | Cache embeddings; only embed new or changed chunks |

## Questions & answers

### Why not just put the whole website into the prompt?
It gets slow and expensive, and models pay less attention to the right part in very long input. Retrieval sends only what matters.

### Do I need a vector database?
Not for a small site with a few thousand chunks. Start simple; move to a vector database when search gets slow.
