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
  
</div>

<div class="banner-display banner-about">	
  <b>I'm Aniruddha Karajgi</b>, a.k.a Polaris000. I graduated in 2021 from BITS Pilani, Rajasthan, India with a Bachelor of Engineering in Computer Science and a minor in Data Science. <br><br>

  I'm an associate data scientist at Tekion, currently working in NLP.<br><br>
  Outside of work, you'll find me reading a good epic fantasy, blogging about my latest interests in data science or working on my digital illustration and photography skills. 
</div>


<div class="banner-projectsexperience">
  <!-- projects -->
  <div class="banner-display banner-projects">
    <h2>Projects</h2>
      Over a the past couple of years, I've worked on several projects: some are full-fledged python packages and websites, like this one, while others focus on a core idea or a small  part of a framework. Some of my projects can be found on the
      <a href="/projects/">Projects</a> page. 
  </div>

<!-- experience -->
  <div class="banner-display banner-experience">
    <h2>Experience</h2>
      I'm currently interning as a data scientist at Tekion. Last year, I mentored with CHAOSS as part of Google Summer of Code '20 and interned at Samsung RnD, Bangalore. I have also worked with CHAOSS as a developer, for GSoC'19. In the past, I have worked at a startup and for a government initiative. For more details, please have a look at the
      <a href="/experience/">Experience</a> page.
  </div>
</div>

<!-- contact social icons -->
<div class="banner-display banner-social">
  <div id="shrinkicons">
    {% include social.html %}
  </div>
</div>


<div class="banner-projectsexperience">

  <!-- blog -->
  <div class="banner-display banner-experience">
    <h2>Blog</h2>

    I write infrequently on several topics, ranging from a technical concept to the latest customizations on my laptop.

    <br><br>
    You can find the other posts on my blog <a href="/blog/">here</a>.
  </div>

  <!-- latest post -->
  <div class="banner-display banner-projects">
    <h2>Latest Post</h2>
      {%- for post in site.posts limit:1 -%}
      <a style="display: block" href="{{ post.url | relative_url }}">
        <ul class="card-display">            
<!--           <img id="post-head-image" src="{{ post.thumbnail }}" />
            <br><br> -->

          <!-- post title -->
          <h3>
            <a class="post-link" href="{{ post.url | relative_url }}">
              {{ post.title | escape }} 
            </a>
          </h3>

            {{ post.content | strip_html | truncatewords: 20 }}
              
        </ul>
      </a>
      {%- endfor -%}

      
  </div>

  <!-- Technical skills -->
  <!-- <div class="banner-display banner-experience"> 
    <h2>Technical Skills</h2>

      Python<br> 
      C<br>
      R<br>
      Java<br>
      Pytorch<br>
      Pandas<br>
      numpy<br>
      matplotlib<br>
      seaborne<br>
      ipython notebooks<br>
      django<br>s
      git / GitHub<br>
      Machine Learning<br>
      Deep Learning<br>
 </div> -->

</div>

