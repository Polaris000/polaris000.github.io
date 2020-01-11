---
layout: aboutpage
title: About
---

<!-- <img src='new.jgp' alt="background" class="bg" /> -->
<div class="banner-display banner-transparent">
  <img id="aboutpagepic" src="/images/profile.jpg" >
  <h2 float:right class="main-intro">Hi. I am Aniruddha.<br>
    Data scientist in the making.<br>
    Former backend web-developer.</h2>
  
</div>



<div class="banner-display banner-verydarkgray">	
<b>I'm Aniruddha Karajgi</b>, a.k.a Polaris000, and I'm currently in my third year at the Pilani campus of BITS Pilani, Rajasthan, pursuing a Bachelor of Engineering in Computer Science along with a minor in Data Science. I was born in Mumbai, and moved to the United States soon after. After spending my early childhood there, I returned to India in 2006.

<br><br>
I was in high school when I first discovered programming. It was a python course on Codecademy. I had watched the first couple of lectures of MITOCW 6.0001 --- the introductory programming course at MIT --- and thought it would be a fun thing to try. And though programming was harder than I had initially anticipated, and I got discouraged several times, something always brought me back. My love for programming developed into a love for all things technical.

<br><br>
My personality is somewhere between an INFJ -A and an ENTJ -A type.  Apart from technology, I enjoy playing with abstract concepts in mathematics, logic, ethics and psychology. I like to get to the bottom of things and don't give up too easily. 
<br><br>

I think the secret to a good life is balance, and that's something I try to keep working on. The obvious difficulty in this is that it's often hard to tell when you have achieved it. This almost always means getting out of my comfort zone --- you generally do more of what you're comfortable with. And though staying in you comfort zone isn't always a problem, it often prevents one from experiencing life to the fullest.
<br><br>

I am a keen observer of my own self. I keep working on my strengths, interests, and more importantly, my mistakes and shortcomings. I like to think that this gets me closer to the "ideal" individual I picture in my mind and I hope I get there one day.


</div>

<div class="banner-display banner-darkgray">
  <h2>Projects</h2>
    Over a the past couple of years, I've worked on several projects: some are full-fledged python packages and websites, like this one, while others focus on a core idea or a small  part of a framework. Some of my projects can be found on the
    <a href="/projects/">Projects</a> page. 
</div>


<div class="banner-display banner-lightgray">
  <h2>Experience</h2>
    I am currently working under a professor on an Image Classification problem. I also worked with CHAOSS, for GSoC'19. In the past, I have worked at a startup  and for a government initiative. For more details, please have a look at the
    <a href="/projects/">Experience</a> page.
</div>

<div class="banner-display banner-darkgray banner-contact">

    <!-- gmail -->
  {%- if site.email -%}

              <a href="mailto:{{ site.email }}">   
                <img src="/images/email.png" style="
                      width: 80px;
                      height: 80px;
                      padding-right: 100px;
                      padding-left: 100px;
                  ">
              </a>
  {%- endif -%}


  <!-- Quora Account -->
<!--   {%- if site.quora_username -%}
    <li>
      <a href="https://www.quora.com/profile/{{ site.quora_username| cgi_escape | escape }}">
        <svg class="svg-icon">
          <use xlink:href="{{ '/assets/minima-social-icons.svg#quora' | relative_url }}"></use>
        </svg>

        <span class="username">Quora</span>
      </a>
    </li>
  {%- endif -%} -->


  <!-- Goodreads account -->
<!--   {%- if site.goodreads_username -%}
    <li>
      <a href="https://www.goodreads.com/{{ site.goodreads_username| cgi_escape | escape }}">
        <svg class="svg-icon">
          <use xlink:href="{{ '/assets/minima-social-icons.svg#goodreads' | relative_url }}"></use>
        </svg> 

        <span class="username">Goodreads</span>
      </a>
    </li>
  {%- endif -%} -->


  <!-- Github Account -->
  {%- if site.github_username -%}

      <a href="https://github.com/{{ site.github_username| cgi_escape | escape }}">
                <img src="/images/github-logo.png" style="
                      width: 80px;
                      height: 80px;
                      padding-right: 100px;
                      padding-left: 100px;
                  ">
      </a>

  {%- endif -%}


  <!-- Linkedin -->
  {%- if site.linkedin_username -%}

      <a href="https://www.linkedin.com/in/{{ site.linkedin_username| cgi_escape | escape }}">
                <img src="/images/linkedin.png" style="
                      width: 80px;
                      height: 80px;
                      padding-right: 100px;
                      padding-left: 100px;
                  ">
      </a>

  {%- endif -%}


<!-- Stackoverflow account -->
  {%- if site.stackoverflow_usernum -%}
    {% capture usernum%}{{site.stackoverflow_usernum}}{%endcapture%}

      <a href="https://stackoverflow.com/users/{{ usernum | escape }}">
                  <img src="/images/stack-overflow.png" style="
                      width: 80px;
                      height: 80px;
                      padding-right: 100px;
                      padding-left: 100px;
                  ">
      </a>

  {%- endif -%}

</div>

