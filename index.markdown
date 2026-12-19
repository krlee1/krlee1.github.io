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
    <p class="research-keywords">
      <strong>Research Keywords</strong>
      <span>Efficient AI</span>
      <span>Safety AI</span>
    </p>
    <nav class="profile-links" aria-label="Contact and profiles">
      <a href="mailto:{{ site.email }}"><span aria-hidden="true">✉️</span> Email</a>
      <a href="https://scholar.google.co.kr/citations?user=Xei6FKcAAAAJ"><span aria-hidden="true">🎓</span> Google Scholar</a>
      <a href="https://www.linkedin.com/in/kyungryeol-lee-60b999335/"><img class="profile-link-icon" src="{{ '/assets/linkedin-in.png' | relative_url }}" alt="" width="21" height="18"> LinkedIn</a>
      <a href="{{ '/CV_krlee.pdf' | relative_url }}?v={{ site.time | date: '%s' }}"><span aria-hidden="true">📑</span> CV</a>
    </nav>
  </div>
  <img class="profile-photo" src="{{ '/profile_3.jpg' | relative_url }}" alt="Kyungryeol Lee" width="180" height="180">
</header>

{% comment %}
<section class="news" aria-labelledby="news">
  <h2 id="news">News</h2>
  <ul class="news-list">
    <li>
      <time datetime="2026-04">04/2026</time>
      <p>Our paper “Training-free Mixed-Resolution Latent Upsampling for Spatially Accelerated Diffusion Transformers” was accepted to <strong>CVPR 2026 as a Highlight</strong>.</p>
    </li>
    <li>
      <time datetime="2026-03">03/2026</time>
      <p>Our paper “Unlearning the Unpromptable: Prompt-free Instance Unlearning in Diffusion Models” was accepted to <strong>CVPR 2026 Workshop MUV</strong>.</p>
    </li>
    <li>
      <time datetime="2025-08">08/2025</time>
      <p>Our paper “Robust Watermarks for Audio Diffusion Models by Quadrature Amplitude Modulation” was accepted for publication in <strong>Pattern Recognition Letters</strong>.</p>
    </li>
    <li>
      <time datetime="2025-02">02/2025</time>
      <p>Our paper “Efficient Personalization of Quantized Diffusion Model without Backpropagation” was accepted to <strong>CVPR 2025</strong>.</p>
    </li>
  </ul>
</section>
{% endcomment %}

<section class="research" aria-labelledby="research">
  <h2 id="research">Research</h2>
  <p class="research-intro">
    My research focuses on making AI models faster and more practical to deploy with limited computational resources.
    Building on my work to accelerate diffusion models and vision transformers, I am exploring how agentic LLMs can use less computation and memory as they plan, reason, and act over many steps.
  </p>
{% include research-papers.html category_heading="h3" paper_heading="h4" %}
</section>
