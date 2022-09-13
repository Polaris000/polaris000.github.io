---
layout: aboutpage
title: About
---

<!-- <img src='new.jgp' alt="background" class="bg" /> -->
<div class="banner-display banner-head">
  <img id="aboutpagepic" src="/images/profile.jpg" >
  <h1 float:right class="main-intro">Hi. I'm Aniruddha,</h1>
      &bull;
    <h2>a Data scientist.</h2>

    Quick Note: This website will not be updated going forwared. Head over to my new website at [polaris000.com](polaris000.com)
  
</div>

<div class="banner-display banner-about">	
  <b>I'm Aniruddha Karajgi</b>, a.k.a Polaris000. I graduated in 2021 from BITS Pilani, Rajasthan, India with a Bachelor of Engineering in Computer Science and a minor in Data Science. <br><br>

  I'm an associate data scientist at Tekion, currently working in NLP.<br><br>
  Outside of work, you'll find me reading a good epic fantasy, blogging about my latest interests in data science or working on my digital illustration and photography skills.<br><br>
  I'm also fluent in exactly 3.14 natural languages.
</div>


<div class="banner-two-col">
  <!-- projects -->
  <div class="banner-display banner-dark-gray">
    <h2>Projects</h2>
      Over the past few of years, I've worked on several projects: some are full-fledged python packages and websites, like this one, while others focus on a core idea. Some of my projects can be found on the
      <a href="/projects/">Projects</a> page. 
  </div>
  <!-- experience -->
  <div class="banner-display banner-light-gray">
    <h2>Experience</h2>
      I'm currently interning as a data scientist at Tekion. Last year, I mentored with CHAOSS as part of Google Summer of Code '20 and interned at Samsung RnD, Bangalore. I have also worked with CHAOSS as a developer, for GSoC'19. In the past, I have worked at a startup and for a government initiative. For more details, please have a look at the
      <a href="/experience/">Experience</a> page.
  </div>
</div>

<!-- contact social icons -->
<div class="banner-display banner-icons">
  <div id="shrinkicons">
    {% include social.html %}
  </div>
</div>


<div class="banner-two-col">
  <!-- blog -->
  <div class="banner-display banner-light-gray">
    <h2>Blog</h2>
    I write sporadically on several topics, ranging from various concepts in machine learning to the latest customizations on my laptop.
    <br><br>
    I started writing in early 2019,
    <br><br>
    You can find my posts <a href="/blog/">here</a>.
  </div>
  <!-- latest post -->
  <div class="banner-display banner-dark-gray">
    <h2>Latest Post</h2>
      {%- for post in site.posts limit:1 -%}
      <a style="display: block;color: white" href="{{ post.url | relative_url }}">
          <img id="latest-post-thumbnail" src="{{ post.thumbnail }}" />
            <br><br>
          <!-- post title -->
          <h3>
              {{ post.title | escape }} 
          </h3>
            {{ post.content | strip_html | truncatewords: 20 }}
        <!-- </ul> -->
      </a>
      {%- endfor -%}
  </div>
</div>

<!-- Technical skills -->
<div class="banner-display banner-icons">
  <div id="shrinkicons">
    {% include skills.html %}
  </div>
</div>