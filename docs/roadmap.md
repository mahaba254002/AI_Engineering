# NLP & RAG Learning Roadmap

## Phase 1: NLP Fundamentals

Learn the basics of text processing.

**Topics**

- NLP Basics
- Corpus
- Document
- Sentence
- Word
- Token
- Type vs Token
- Vocabulary
- Stopwords
- Stemming
- Lemmatization
- Tokenization
- Regular Expressions
- Text Preprocessing

**Libraries**

```python
re
collections
nltk
spacy
```

---

## Phase 2: Classical NLP

Convert text into numerical features.

**Topics**

- Bag of Words (BoW)
- N-Grams
- TF-IDF
- Cosine Similarity

**Libraries**

```python
sklearn.feature_extraction.text
```

**Projects**

- Spam Detection
- Document Similarity
- News Classification

---

## Phase 3: Word Embeddings

Represent words as dense vectors.

**Topics**

- Word2Vec
- CBOW
- Skip-Gram
- GloVe
- FastText

**Libraries**

```python
gensim
```

---

## Phase 4: Transformers

Learn how modern language models understand text.

**Topics**

- Attention
- Self-Attention
- Positional Encoding
- Encoder & Decoder
- BERT
- GPT
- T5
- Llama

**Libraries**

```python
transformers
torch
```

---

## Phase 5: Text Embeddings

Convert sentences and documents into vectors.

**Topics**

- Sentence Embeddings
- Semantic Search
- Cosine Similarity
- Embedding Models

**Libraries**

```python
sentence-transformers
```

---

## Phase 6: Vector Databases

Store and retrieve embeddings efficiently.

**Topics**

- Vector Search
- ANN Search
- HNSW
- Metadata Filtering

**Tools**

- FAISS
- ChromaDB
- Qdrant
- Pinecone
- Milvus

---

## Phase 7: Retrieval-Augmented Generation (RAG)

Combine retrieval with LLMs.

**Topics**

- Chunking
- Embeddings
- Vector Search
- Top-k Retrieval
- Prompt Engineering
- Context Injection
- Hallucination
- Evaluation

**Pipeline**

```text
Query
   ↓
Embedding
   ↓
Vector Search
   ↓
Relevant Chunks
   ↓
LLM
   ↓
Answer
```

---

## Phase 8: Advanced RAG

**Topics**

- Hybrid Search
- BM25
- Re-ranking
- Parent Document Retrieval
- Recursive Chunking
- GraphRAG
- Agentic RAG
- Multi-Modal RAG

---

## Phase 9: AI Applications

Build production-ready AI systems.

**Frameworks**

- LangChain
- LlamaIndex
- LangGraph
- Haystack
- n8n AI
- FastAPI
- Docker
- Redis

---

# Recommended Projects

1. Chat with PDF
2. Resume Search Engine
3. FAQ Chatbot
4. Hospital RAG Assistant
5. Research Paper Assistant
6. Semantic Search Engine
7. Legal Document Q&A
8. Multi-Agent RAG System


# Tokenization & Text Processing — Practice Exercise Set
### 65 exercises · Beginner → PhD level · MCQ + Coding + Logical/Conceptual
*Companion to: Jurafsky & Martin, "Words and Tokens" (Ch. 2)*

**How to use this set**: each section is ordered by difficulty tier. Tiers roughly map to:
- 🟢 **Beginner** — first exposure, definitions and direct recall
- 🟡 **Intermediate** — applying an algorithm by hand or in short code
- 🟠 **Advanced** — undergrad/Master's level, multi-step reasoning or implementation
- 🔴 **PhD** — open-ended, research-adjacent, requires synthesizing multiple concepts

An **Answer Key** is provided at the end for the MCQs and short logical questions. Coding exercises have solution *sketches*, not full solutions — work them out yourself first.

---

## Section A — Multiple Choice Questions (26)

### 🟢 Beginner (1–8)

**A1.** In the sentence *"the cat sat on the mat"*, how many word **types** are there (ignore punctuation, case-insensitive)?
a) 4  b) 5  c) 6  d) 7

**A2.** What is the standard term for the total count of running words in a corpus (as opposed to distinct words)?
a) Vocabulary  b) Word type  c) Word instance  d) Lemma

**A3.** Which of the following is a **filled pause / disfluency**, not a standard word?
a) "however"  b) "um"  c) "cats"  d) "quickly"

**A4.** Unicode code points are conventionally written with which prefix?
a) `0x`  b) `U+`  c) `#`  d) `\u`

**A5.** Which encoding is backward-compatible with ASCII at the single-byte level?
a) UTF-16  b) UTF-32  c) UTF-8  d) None of these

**A6.** A **morpheme** is best defined as:
a) A single character  b) A whole word  c) The minimal meaning-bearing unit of language  d) A sentence boundary marker

**A7.** In regex, which character means "zero or more of the preceding element"?
a) `+`  b) `?`  c) `*`  d) `.`

**A8.** The minimum edit distance between `"cat"` and `"cat"` (identical strings) is:
a) 1  b) 3  c) 0  d) undefined

### 🟡 Intermediate (9–16)

**A9.** Which languages does the book cite as being at the *isolating* end of the morphemes-per-word scale?
a) Turkish, Russian  b) Vietnamese, Cantonese  c) Greenlandic, Koryak  d) English, German

**A10.** In BPE training, what determines which pair of adjacent tokens gets merged at each step?
a) Alphabetical order  b) The pair with highest frequency in the current corpus  c) Random selection  d) The shortest pair

**A11.** What is the UTF-8 encoding of any ASCII character (code point 0–127)?
a) Always 2 bytes  b) Always 4 bytes  c) Exactly 1 byte, identical to the ASCII byte  d) Variable, 1–4 bytes depending on font

**A12.** Which regex correctly matches the standalone word "the" but not "there" or "other"?
a) `the`  b) `[tT]he`  c) `\bthe\b`  d) `.*the.*`

**A13.** Under Heaps'/Herdan's Law `|V| = kN^β`, what happens to vocabulary growth as corpus size N increases, assuming a fixed β between 0 and 1?
a) Vocabulary size grows linearly with N  b) Vocabulary growth rate slows relative to N (sub-linear growth)  c) Vocabulary size becomes constant  d) Vocabulary shrinks

**A14.** Which of these is an example of a **derivational** morpheme (as opposed to inflectional)?
a) `-s` in `cats`  b) `-ed` in `walked`  c) `-ly` in `carefully`  d) `-ing` (present progressive) in `walking`

**A15.** What does the regex `(?:pattern)` denote?
a) A capturing group  b) A non-capturing group  c) A negative lookahead  d) A backreference

**A16.** In the Levenshtein-distance variant used in the book's worked example (ins=1, del=1, sub=2), what is the edit distance between `"intention"` and `"execution"`?
a) 5  b) 8  c) 3  d) 10

### 🟠 Advanced (17–22)

**A17.** Byte-level BPE tokenizers (like GPT-2's) guarantee there is never an "unknown token" primarily because:
a) They have an infinitely large vocabulary  b) They fall back to raw bytes, of which there are only 256 possible values  c) They use a dictionary lookup for every word  d) They only tokenize English

**A18.** Why does the same BPE tokenizer typically produce *more* tokens per word for Spanish than for English, even though Spanish is not a low-resource language?
a) Spanish words are inherently longer  b) The training data (and hence the merge vocabulary) is dominated by English text  c) Spanish has no morphology  d) BPE cannot process accented characters

**A19.** Which statement about Chinese word segmentation is TRUE per the chapter?
a) There is one universally agreed segmentation standard  b) Chinese orthography marks word boundaries with spaces like English  c) The same sentence can be validly segmented into a different number of "words" depending on the segmentation standard used (e.g. Chinese Treebank vs. Peking University)  d) Chinese cannot be tokenized at all

**A20.** SuperBPE / BoundlessBPE differ from standard BPE mainly by:
a) Using character n-grams instead of merges  b) Allowing merges to span across whitespace/punctuation boundaries in a second training stage  c) Removing the need for a trainer  d) Only operating on numbers

**A21.** In minimum edit distance dynamic programming, `D[i][j]` depends on which previously computed cells?
a) Only `D[i-1][j-1]`  b) `D[i-1][j]`, `D[i][j-1]`, and `D[i-1][j-1]`  c) All cells in row `i-1`  d) Only cells in column `j`

**A22.** A negative lookahead `(?!pattern)` in regex:
a) Consumes the matched text and moves the pointer forward  b) Asserts that `pattern` does NOT match ahead, without consuming any characters  c) Is identical to `[^pattern]`  d) Only works at the end of a string

### 🔴 PhD level (23–26)

**A23.** Consider a BPE tokenizer trained with a fusional language like Russian, where a single affix (e.g., `-om`) conflates multiple grammatical categories (case, number, declension). Which statement best characterizes the interaction between BPE and fusional morphology?
a) BPE will always perfectly recover the true morpheme boundaries because it is frequency-driven  b) BPE has no way to know which substrings are "true" morphemes; it may merge `-om` as an opaque unit or split it inconsistently across different stems, since it optimizes purely for corpus statistics, not linguistic structure  c) Fusional languages cannot be tokenized by BPE at all  d) BPE requires a separate morphological analyzer as a hard prerequisite

**A24.** Heaps' Law is sometimes claimed to be mathematically derivable from Zipf's Law. Under what specific assumption does this derivation hold?
a) It holds for any frequency-rank distribution  b) It holds only under the assumption of random sampling from a strict power-law (Zipfian) frequency-rank distribution, giving `γ = 1/α`  c) It never holds — the two laws are unrelated  d) It holds only for polysynthetic languages

**A25.** Two-regime behavior in empirical Heaps' Law curves (steep initial slope near γ≈1, flatter slope ≈0.44 later) is best explained by:
a) A change in the underlying language mid-corpus  b) The initial exhaustion of the (small, closed) set of function words, after which growth is driven by the effectively unbounded set of content words (names, technical terms)  c) A bug in the counting algorithm  d) Random noise with no structural explanation

**A26.** Given that byte-level BPE vocabularies are trained to maximize compression on a fixed training distribution, what is a principled critique of using **bytes-per-token** as the sole efficiency metric when comparing tokenizers across languages?
a) There is no valid critique; bytes-per-token is a perfect universal metric  b) Bytes-per-token conflates *compression efficiency* with *downstream model quality* — a tokenizer can achieve high bytes-per-token while still fragmenting semantically meaningful units in a language, harming representation learning even though the raw compression ratio looks good  c) Bytes-per-token cannot be computed for non-English languages  d) It is only valid for measuring code, not natural language

---

## Section B — Coding Exercises (20)

*(Python assumed. Where relevant, use the standard library `re`, plus `regex` for `\p{L}`-style classes.)*

### 🟢 Beginner (B1–B5)

**B1.** Write a function `word_types_and_instances(text)` that returns `(num_types, num_instances)` for a lowercase, punctuation-stripped tokenization of `text`.

**B2.** Write a function `is_ascii(s)` that returns `True` if every character in `s` has a code point ≤ 127 (i.e., is representable in ASCII), else `False`. Do not use any pre-built "is ASCII" method — check code points directly with `ord()`.

**B3.** Write a regex pattern (as a Python raw string) that matches any string consisting **only** of digits, and test it against `"12345"`, `"12a45"`, `""`.

**B4.** Write a function `to_utf8_bytes(s)` that returns the UTF-8 byte representation of a string as a list of hex strings (e.g., `"hi"` → `['0x68', '0x69']`).

**B5.** Using `re.findall`, extract all hashtags (`#word`) from a tweet-like string, e.g. `"Loving the #nlp course, #ai is fun!"` → `['#nlp', '#ai']`.

### 🟡 Intermediate (B6–B11)

**B6.** Implement `heaps_law_fit(N_values, V_values)` that fits `log|V| = log(k) + β·log(N)` via linear regression (e.g. `numpy.polyfit`) and returns `(k, beta)`.

**B7.** Write a function `char_ngram_frequencies(text, n)` that returns a `Counter` of all character n-grams of length `n` in `text` (no whitespace stripping needed, but do lowercase).

**B8.** Implement the **BPE pair-counting step** only: given a dict mapping `tuple_of_symbols -> count`, write `get_pair_counts(vocab)` that returns a `Counter` of adjacent symbol-pair frequencies (this is one function from the full BPE trainer — implement it standalone and test it on `{('l','o','w'): 5, ('l','o','w','e','r'): 2}`).

**B9.** Write a regex-based function `strip_disfluencies(utterance)` that removes standalone `uh`, `um`, and word-fragments ending in `-` (e.g., `"main-"`) from a transcribed utterance, e.g. `"I do uh main- mainly business"` → `"I do mainly business"`. (Hint: be careful with whitespace clean-up afterward.)

**B10.** Implement `swap_date_format(text)` using `re.sub` with capture groups to convert all `mm/dd/yyyy` dates in `text` to `dd-mm-yyyy` format.

**B11.** Write a function `find_repeated_words(text)` using a regex capture group + backreference that returns all *immediately repeated* words (e.g., `"the the"`, case-insensitive).

### 🟠 Advanced (B12–B16)

**B12.** Implement the **full BPE trainer** from scratch (training loop only — no external libraries): `train_bpe(corpus: list[tuple[str,int]], k: int) -> list[tuple[str,str]]`, returning the ordered list of merges. Test it on the book's own corpus: `[("set",1), ("new",2), ("renew",2), ("reset",1)]` and confirm your first two merges are `('n','e')` then `('ne','w')`.

**B13.** Implement the **BPE encoder**: `bpe_encode(word: str, merges: list[tuple[str,str]]) -> list[str]`, which applies the learned merges *in order* (not by frequency) to a new word. Test that an unseen word like `"newer"` segments sensibly given merges learned from B12.

**B14.** Implement `min_edit_distance(source, target, ins_cost=1, del_cost=1, sub_cost=1) -> int` via dynamic programming (do **not** use `difflib` or any library — build the DP table yourself). Verify `min_edit_distance("intention", "execution", sub_cost=2) == 8`.

**B15.** Extend B14 into `min_edit_distance_with_alignment(...)` that also returns the operation list (`match`/`substitute`/`insert`/`delete`) via backtrace pointers, reproducing the alignment style shown in the book's Fig. 2.19.

**B16.** Write a rule-based tokenizer `tokenize_en(text)` using a single compiled regex (verbose mode `(?x)`) that correctly handles: abbreviations (`U.S.A.`), hyphenated words (`poster-print`), currency (`$12.40`), percentages (`82%`), ellipsis (`...`), and standalone punctuation — matching the behavior of NLTK's `regexp_tokenize` example in the book (Fig. 2.16).

### 🔴 PhD level (B17–B20)

**B17.** Implement a **byte-level** BPE trainer (i.e., initial vocabulary = the 256 possible byte values, not characters) and train it on a small multilingual toy corpus containing both English and a non-Latin script (e.g., mix in some Chinese or Arabic text). Empirically measure and report *tokens-per-character* separately for the English portion vs. the non-English portion. Explain the resulting gap in terms of training-data composition.

**B18.** Implement a variant of BPE ("SuperBPE-lite") that runs standard whitespace-respecting BPE for the first `k1` merges, then **disables the whitespace pretokenization boundary** and allows merges across spaces for an additional `k2` merges. Compare the resulting *bytes-per-token* efficiency against standard BPE at the same total vocabulary size (`k1+k2` merges) on a paragraph of real text.

**B19.** Implement a cost-sensitive edit distance where substitution cost depends on **keyboard adjacency** (e.g., substituting `e`→`r` should cost less than `e`→`p`, since `e` and `r` are adjacent on a QWERTY keyboard). Use it to build a toy spelling-correction function that returns the single closest word from a small dictionary to a misspelled input, and discuss a case where this outperforms uniform-cost Levenshtein distance and a case where it does not.

**B20.** Design (in code + a short written justification) an experiment to empirically test whether a given BPE-tokenized vocabulary's growth still obeys Heaps' Law when tokens (not words) are the unit of counting, i.e. re-derive `β` for token-level rather than word-level vocabulary growth on a large corpus, and discuss whether you expect `β_token` to be larger, smaller, or equal to `β_word`, and why.

---

## Section C — Logical / Conceptual Reasoning (19)

### 🟢 Beginner (C1–C4)

**C1.** True or False, with a one-sentence justification: "A word type and a word token/instance always have the same count in any corpus."

**C2.** If a corpus has 1,000 word instances and 250 word types, what does that tell you about repetition in the corpus? Would you expect this ratio to increase or decrease if the corpus were 10x larger, and why?

**C3.** Explain in your own words why `len("café")` in Python (as a `str`) does **not** equal `len("café".encode("utf-8"))`. What is each number actually counting?

**C4.** Why can't we just define "word" as "a maximal sequence of characters between two spaces" and call it done, cross-linguistically? Give one specific counterexample language/phenomenon from the chapter.

### 🟡 Intermediate (C5–C9)

**C5.** Explain, step by step, why the regex `r"[catdog]"` does **not** correctly match either the string `"cat"` or the string `"dog"` as whole words, and what the correct regex would be.

**C6.** A colleague argues: "Since BPE just merges the most frequent character pairs, it will always discover exactly the true linguistic morphemes of a language." Give a concrete counterargument or counterexample.

**C7.** Explain why BPE training disallows merges across word boundaries (i.e., pre-tokenization happens first). What would likely go wrong if merges were allowed across boundaries from the very first step (with no vocabulary-size safeguard)?

**C8.** The chapter distinguishes function words from content words when refining Heaps' Law into a two-regime model. Explain, using the sheep-breeding regex analogy or any example of your choice, why function words are a *closed* class while content words are *open*.

**C9.** Consider the regex `r"the*"` vs `r"(the)*"`. Explain precisely how operator precedence causes these two patterns to behave completely differently, and give one string that matches one but not the other.

### 🟠 Advanced (C10–C14)

**C10.** A tokenizer engineer claims: "Since UTF-8 guarantees no unknown tokens at the byte level, my byte-level BPE tokenizer can never fail on any input text, in any language, ever." Evaluate this claim — is it true, partially true, or false? What *can* still go wrong even though there are no OOV tokens?

**C11.** Explain why the minimum edit distance recurrence `D[i,j] = min(D[i-1,j]+1, D[i,j-1]+1, D[i-1,j-1]+cost)` is a valid dynamic programming formulation — specifically, what "optimal substructure" property is being relied upon, and why greedily choosing character-by-character (without DP) would fail to find the true minimum in general.

**C12.** Given that Chinese has no orthographic word boundaries, and that "words" can legitimately be defined at 3, 5, or 7 units for the same sentence depending on segmentation standard (per the chapter's example), what does this imply for evaluating a Chinese NLP system's "word error rate" or "vocabulary size" — i.e., why are these metrics not directly comparable across systems using different segmentation standards?

**C13.** Compare and contrast **inflectional** vs. **derivational** morphemes along three axes: (a) productivity/predictability, (b) whether they change grammatical category, (c) whether tokenizing them separately would likely help or hurt a downstream task like sentiment classification. Justify each answer.

**C14.** Multilingual LLM tokenizers trained predominantly on English data oversegment other languages (e.g., Spanish into ~2x more tokens per word than English). Trace through the *downstream consequences* of this oversegmentation on: (a) effective context window length available for non-English text, (b) training/inference compute cost per "unit of content," and (c) potential representational quality of non-English semantics. Connect each consequence back to a specific mechanism described in the chapter.

### 🔴 PhD level (C15–C19)

**C15.** The chapter notes Heaps' Law can be *derived* from Zipf's Law only under a random-sampling assumption from a strict power-law distribution. Real corpora are not generated by i.i.d. random sampling from a fixed distribution (word choice is contextually and topically correlated, and the underlying "distribution" itself may drift over a large corpus — e.g., new named entities entering the discourse over time). Propose a modification to the random-sampling model that would better capture bursty, topic-correlated word usage, and hypothesize how it would change the *shape* of the resulting empirical Heaps' curve (not just β, but qualitative shape, e.g., staircase vs. smooth).

**C16.** Byte-Pair Encoding is fundamentally a **greedy, frequency-driven, corpus-dependent** compression algorithm, not a linguistic model. Construct a rigorous argument (using at least the concepts of *morphological typology*, *fusion*, and *Heaps' Law*) for why a single BPE vocabulary, however large, cannot simultaneously be "fair" (in the sense of equal tokens-per-unit-of-meaning) across a typologically diverse set of languages spanning isolating to polysynthetic and agglutinative to fusional. What would a genuinely typology-aware tokenization scheme need to do differently?

**C17.** SuperBPE/BoundlessBPE relax the "no merges across whitespace" constraint used in standard BPE. Discuss the trade-off this introduces between (a) *encoding efficiency* (bytes-per-token) and (b) *the interpretability / compositionality of the resulting token vocabulary* for downstream probing or interpretability research (e.g., mechanistic interpretability work that assumes tokens correspond to reasonably atomic linguistic units). Is there a principled stopping point for how "super" a superword token should be allowed to get, and what criterion would you use to decide it?

**C18.** Formally, minimum edit distance with unit costs is a metric (satisfies non-negativity, identity, symmetry, triangle inequality). Does the version used in the book's worked example (ins=del=1, sub=2) still satisfy the triangle inequality? Prove or disprove it, and explain why this property matters if edit distance is to be used as a similarity function inside a nearest-neighbor spelling corrector or a clustering algorithm over word forms.

**C19.** Design a study (methodology only — datasheet-style, per Section 2.5) to empirically test whether disfluency retention (keeping `uh`/`um`/fragments as tokens, per Section 2.1) measurably improves downstream ASR word-error-rate versus stripping them, while controlling for the confound that speakers who use more disfluencies may also differ demographically (per the AAE/code-switching discussion in Section 2.5) from speakers who use fewer. What corpus properties would you need to document in your datasheet to make the comparison valid and reproducible?

---

## Answer Key — Section A (MCQ)

| Q | Answer | Q | Answer | Q | Answer |
|---|---|---|---|---|---|
| A1 | b (5: the, cat, sat, on, mat) | A10 | b | A19 | c |
| A2 | c | A11 | c | A20 | b |
| A3 | b | A12 | c | A21 | b |
| A4 | b | A13 | b | A22 | b |
| A5 | c | A14 | c | A23 | b |
| A6 | c | A15 | b | A24 | b |
| A7 | c | A16 | b | A25 | b |
| A8 | c | A17 | b | A26 | b |
| A9 | b | A18 | b | | |

## Answer Key — Section C (short justification hints, not full model answers)

- **C1**: False — types count distinct words, instances count total running occurrences; they're equal only in the degenerate case where every word in the corpus is unique.
- **C2**: Ratio (types/instances) of 0.25 indicates moderate repetition; per Heaps' Law, this ratio should **decrease** as N grows (types grow sub-linearly, roughly as N^β with β<1), since a larger sample re-uses existing common words more than it introduces new ones — at least until proportionally rarer content words dominate new growth.
- **C3**: `len()` on a Python `str` counts **Unicode code points** (café = 4 code points: c,a,f,é); `.encode('utf-8')` length counts **bytes**, and `é` alone takes 2 bytes in UTF-8, giving 5 total.
- **C4**: Chinese/Japanese/Thai have no whitespace-marked word boundaries at all — "space-delimited" fails as a definition outright for these scripts.
- **C5**: `[catdog]` is a **character class** meaning "any one of c,a,t,d,o,g" — it does not mean the sequence "cat" or "dog." Correct: `r"cat|dog"` (with word boundaries if needed: `r"\b(cat|dog)\b"`).
- **C6**: Counterexample: BPE merges are purely frequency-driven and can merge across true morpheme boundaries if a substring happens to co-occur often (e.g., merging part of a stem with part of a following affix), or fail to merge a rare-but-real morpheme if it's infrequent in training data.
- **C7**: Without word-boundary constraints, BPE could learn merges that span two unrelated words purely because they happen to co-occur frequently (e.g., "of the" as a single token), producing a vocabulary of multi-word idioms rather than useful subword units, and losing the ability to compose novel word combinations — this is essentially what SuperBPE intentionally re-introduces as a controlled, staged relaxation (see C17).
- **C8**: Function words are a small, grammatically fixed set (articles, prepositions) that a language rarely adds to; content words (especially proper nouns, technical terms) are coined continuously as new people/places/concepts/products appear — an open class by nature.
- **C9**: `the*` : the Kleene star binds only to `e` (highest precedence after grouping), so it means "th" + zero-or-more "e"s → matches `th`, `the`, `thee`, `theee`, not `thethe`. `(the)*` groups the whole sequence, so the star applies to the entire unit "the" → matches empty string, `the`, `thethe`, `thethethe`, etc. Example string matching one but not the other: `"thethe"` matches `(the)*` but not `the*`.
- **C10–C19**: Open-ended; use the hints embedded in each question's phrasing as your rubric anchor — a full answer should explicitly name the relevant chapter concept(s) (e.g., Heaps' Law two-regime model, morphological typology axes, triangle-inequality proof, datasheet fields) rather than giving only a general-knowledge answer.

---

*Tip: for the coding exercises, first write your solution without looking at the teaching notebook, then compare your BPE/edit-distance implementations against the reference versions in `words_and_tokens.ipynb` to check for divergent behavior on edge cases (empty strings, single-character words, ties in BPE pair frequency, etc.).*