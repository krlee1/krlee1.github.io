---
layout: page
nav: about
---

<header id="about" class="profile">
  <div class="profile-info">
    <h1>{% include site-name.html %}</h1>
    <p class="bio">
      Hi! 👋 I am a third-year MS/PhD integrated student in <a href="https://ece.snu.ac.kr/">Electrical and Computer Engineering</a> at <a href="https://www.snu.ac.kr/index.html">Seoul National University</a>.
      I work under the supervision of Professor <a href="https://icl.snu.ac.kr/">Se Young Chun</a>.
    </p>
    <nav class="profile-links" aria-label="Contact and profiles">
      <a href="mailto:{{ site.email }}"><span aria-hidden="true">✉️</span> Email</a>
      <a href="https://scholar.google.co.kr/citations?user=Xei6FKcAAAAJ"><span aria-hidden="true">🎓</span> Google Scholar</a>
      <a href="https://www.linkedin.com/in/kyungryeol-lee-60b999335/"><span aria-hidden="true">💼</span> LinkedIn</a>
      <a href="{{ '/CV_krlee.pdf' | relative_url }}"><span aria-hidden="true">📑</span> CV</a>
    </nav>
  </div>
  <img class="profile-photo" src="{{ '/profile_3.jpg' | relative_url }}" alt="Kyungryeol Lee" width="180" height="180">
</header>

<section class="news" aria-labelledby="news">
  <h2 id="news">News</h2>
  <ul class="news-list">
    <li>
      <time datetime="2026-04">04/2026</time>
      <p>Our paper “<strong>Training-free Mixed-Resolution Latent Upsampling for Spatially Accelerated Diffusion Transformers</strong>” was accepted to <strong>CVPR 2026 as a Highlight</strong>.</p>
    </li>
    <li>
      <time datetime="2026-03">03/2026</time>
      <p>Our paper “<strong>Unlearning the Unpromptable: Prompt-free Instance Unlearning in Diffusion Models</strong>” was accepted to the <strong>CVPR 2026 Workshop on Machine Unlearning for Vision</strong>.</p>
    </li>
    <li>
      <time datetime="2025-08">08/2025</time>
      <p>Our paper “<strong>Robust Watermarks for Audio Diffusion Models by Quadrature Amplitude Modulation</strong>” was accepted for publication in <strong>Pattern Recognition Letters</strong>.</p>
    </li>
    <li>
      <time datetime="2025-02">02/2025</time>
      <p>Our paper “<strong>Efficient Personalization of Quantized Diffusion Model without Backpropagation</strong>” was accepted to <strong>CVPR 2025</strong>.</p>
    </li>
  </ul>
</section>

<section class="research" aria-labelledby="research">
  <h2 id="research">Research</h2>
  <p class="research-intro">
    My research focuses on making AI models faster and less computationally demanding.
    Building on my work on accelerating and quantizing diffusion models and vision transformers, I am now exploring how to improve the efficiency of agentic LLMs.
  </p>

{% include publications.html category_heading="h3" paper_heading="h4" %}
</section>
