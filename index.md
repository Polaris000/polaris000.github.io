---
layout: aboutpage
title: About
---

<!-- <img src='new.jgp' alt="background" class="bg" /> -->
<div class="banner-display banner-head">
  <img id="aboutpagepic" src="/images/profile.jpg" >
  <h2 float:right class="main-intro">Hi. I am Aniruddha.<br>
    A Data scientist <del>in the making</del>.<br>
    Former backend web-developer.</h2>
  
</div>

<div class="banner-display banner-about">	
  <b>I'm Aniruddha Karajgi</b>, a.k.a Polaris000, and I'm currently in my fourth year at the Pilani campus of BITS Pilani, Rajasthan, pursuing a Bachelor of Engineering in Computer Science along with a minor in Data Science. I was born in Mumbai, and moved to the United States soon after. After spending my early childhood there, I returned to India in 2006.

  <br><br>
  I was in high school when I first discovered programming. It was a python course on Codecademy. I had watched the first couple of lectures of MITOCW 6.0001 --- the introductory programming course at MIT --- and thought it would be a fun thing to try. And though programming was harder than I had initially anticipated, and I got discouraged several times, something always brought me back. My love for programming developed into a love for all things technical.

  <br><br>
  My personality is somewhere between an INFJ -A and an INTJ -T type.  Apart from technology, I enjoy playing with abstract concepts in mathematics, logic, ethics and psychology. I like to get to the bottom of things and don't give up too easily. 
  <br><br>

  I think the secret to a good life is balance, and that's something I try to keep working on. The obvious difficulty in this is that it's often hard to tell when you have achieved it. This almost always means getting out of my comfort zone --- you generally do more of what you're comfortable with. And though staying in you comfort zone isn't always a problem, it often prevents one from experiencing life to the fullest.
  <br><br>

  I am a keen observer of my own self. I keep working on my strengths, interests, and more importantly, my mistakes and shortcomings. I like to think that this gets me closer to the "ideal" individual I picture in my mind and I hope I get there one day.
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

