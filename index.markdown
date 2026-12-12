---
layout: page
---

<header class="profile">
  <div class="profile-info">
    <h1>{{ site.title | escape }}</h1>
    <p class="bio">
      Hi! 👋 I am a second-year MS/PhD integrated student in <a href="https://ece.snu.ac.kr/">Electrical and Computer Engineering</a> at <a href="https://www.snu.ac.kr/index.html">Seoul National University</a>.
      I work under the supervision of Professor <a href="https://icl.snu.ac.kr/">Se Young Chun</a>.
    </p>
    <div class="interests">
      <strong>Research Interests</strong>
      <ul>
        <li><strong>Efficient AI</strong> <span>acceleration, pruning, quantization</span></li>
        <li><strong>Safety AI</strong> <span>watermark, machine unlearning</span></li>
      </ul>
    </div>
    <nav class="profile-links" aria-label="Contact and profiles">
      <a href="mailto:{{ site.email }}">{{ site.email }}</a>
      <a href="https://scholar.google.co.kr/citations?user=Xei6FKcAAAAJ">Google Scholar</a>
      <a href="https://www.linkedin.com/in/kyungryeol-lee-60b999335/">LinkedIn</a>
      <a href="{{ '/CV_krlee.pdf' | relative_url }}">CV</a>
    </nav>
  </div>
  <img class="profile-photo" src="{{ '/profile_3.jpg' | relative_url }}" alt="Kyungryeol Lee" width="180" height="180">
</header>

<section class="research" aria-labelledby="research">
  <h2 id="research">Research</h2>

  <h3 class="year">2026</h3>

  <article class="paper paper-highlight">
    <h4>Training-free Mixed-Resolution Latent Upsampling for Spatially Accelerated Diffusion Transformers</h4>
    <p class="authors">Wongi Jeong*, <strong>Kyungryeol Lee*</strong>, Hoigi Seo, Se Young Chun (*co-first)</p>
    <p class="venue"><em>Conference on Computer Vision and Pattern Recognition (<strong>CVPR</strong>)</em>, 2026 <strong class="highlight">Highlight</strong></p>
    <ul class="paper-links">
      <li><a href="https://openaccess.thecvf.com/content/CVPR2026/html/Jeong_Training-free_Mixed-Resolution_Latent_Upsampling_for_Spatially_Accelerated_Diffusion_Transformers_CVPR_2026_paper.html">Paper</a></li>
      <li><a href="https://arxiv.org/abs/2507.08422">arXiv</a></li>
      <li><a href="https://ignoww.github.io/RALU_project/">Project</a></li>
      <li><a href="https://github.com/ignoww/RALU">Code</a></li>
    </ul>
  </article>

  <article class="paper">
    <h4>Unlearning the Unpromptable: Prompt-free Instance Unlearning in Diffusion Models</h4>
    <p class="authors"><strong>Kyungryeol Lee*</strong>, Kyeonghyun Lee*, Seongmin Hong*, Byung Hyun Lee, Se Young Chun (*co-first)</p>
    <p class="venue"><em>CVPR Workshop on Machine Unlearning for Vision</em>, 2026</p>
    <ul class="paper-links">
      <li><a href="https://arxiv.org/abs/2603.10445">arXiv</a></li>
    </ul>
  </article>

  <h3 class="year">2025</h3>

  <article class="paper">
    <h4>Efficient Personalization of Quantized Diffusion Model without Backpropagation</h4>
    <p class="authors">Hoigi Seo*, Wongi Jeong*, <strong>Kyungryeol Lee</strong>, Se Young Chun (*co-first)</p>
    <p class="venue"><em>Conference on Computer Vision and Pattern Recognition (<strong>CVPR</strong>)</em>, 2025</p>
    <ul class="paper-links">
      <li><a href="https://openaccess.thecvf.com/content/CVPR2025/html/Seo_Efficient_Personalization_of_Quantized_Diffusion_Model_without_Backpropagation_CVPR_2025_paper.html">Paper</a></li>
      <li><a href="https://arxiv.org/abs/2503.14868">arXiv</a></li>
      <li><a href="https://ignoww.github.io/ZOODiP_project/">Project</a></li>
      <li><a href="https://github.com/ignoww/ZOODiP">Code</a></li>
    </ul>
  </article>

  <article class="paper">
    <h4>Robust Watermarks for Audio Diffusion Models by Quadrature Amplitude Modulation</h4>
    <p class="authors"><strong>Kyungryeol Lee*</strong>, Seongmin Hong*, Se Young Chun (*co-first)</p>
    <p class="venue"><em>Pattern Recognition Letters</em>, 2025</p>
    <ul class="paper-links">
      <li><a href="https://www.sciencedirect.com/science/article/pii/S0167865525003083">Paper</a></li>
    </ul>
  </article>
</section>
