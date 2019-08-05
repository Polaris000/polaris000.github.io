---
layout: aboutpage
title: About
---

<!-- <img src='new.jgp' alt="background" class="bg" /> -->
<div class="banner-display banner-maroon">
  <img id="aboutpagepic" src="/images/profile.jpg" >
  <h2 float:right>Hi. I am Aniruddha, aspiring data scientist
  and former backend web developer.</h2>
  
</div>



<div class="banner-display banner-blue">	
<b>My name is Aniruddha Karajgi and I'm currently in my third year at the Pilani campus of BITS Pilani, Rajasthan, pursuing a Bachelor of Engineering in Computer Science along with a minor in Data Science. I was born in Mumbai, and moved to New Jersey soon after. After spending my early years there, I returned to India.
<br><br>
I was in high school when I first tried programming. It was a python course on codecademy. I had watched the first lecture of MITOCW 6.0001 and thought it might be cool to understand how computers understand commands and instructions, without going into the specifics. Soon after, I picked up C. Currently, I program in python, C, Java and bash, with a good understanding of html and css. I am comfortable with git. I have used several python frameworks from pandas and numpy to urllib, and bs4.
<br><br>
My personality is exactly between an INFJ -A and an ENTJ -A type. I am fascinated by the world we live in, and love fun facts. Apart from computer science, I enjoy learning and understanding abstract concepts in mathematics, logic and both behavioral and developmental psychology. Basically, I like to get to the bottom of things and don't give up too easily, at the same time making sure that I'm not overdoing it, wasting mine and others' time in the process.
<br><br>
I am a keen observer of my own self. I keep track of my habits, strengths, interests, and more importantly, my mistakes and shortcomings. I like to think that these habits and thought processing get me closer to "ideal" individual I picture in my mind.</b>
</div>

<!-- The title of this page summarizes me on a very broad level.
### Books
Out of all my hobbies, which include speedcubing, sudoku, drawing and playing table-tennis, the one that stands out is reading. I started reading after finishing third grade. It was a few months after my family returned to India. It was also the first time I had topped my class. My dad gifted me a novel from the popular Famous Five series, authored by Enid Blyton. I never stopped reading after that, and now, many years and several hundred book later, I realize it was one of the best decisions of my life.
### Bytes
This represents my technical side. I started learning advanced math and computer science, because I thought I might be interested in such things. With every course I take or concept I understand, my love for technology, abstract mathematics and more importantly, programming gets stronger. 
### Balance
I am all about balance.  -->

<div class="banner-display banner-green">
  <h2>Projects</h2>
    Over a the past couple of years, I've worked on several projects: some are full-fledged python packages and websites, like this one, while others focus on a core idea or a small  part of a framework. A few of my projects can be found on the
    <a href="/projects/">Projects</a> page. 
</div>


<div class="banner-display banner-purple">
  <h2>Experience</h2>
    I am currently working with CHAOSS, for GSoC'19. I have worked at a startup
    and for a government initiative. For more details, please have a look at the
    <a href="/projects/">Experience</a> page.
</div>

<div class="banner-display banner-maroon">
  <h2>Contact</h2>
    <!-- gmail -->
  {%- if site.email -%}

            <li>
              <a href="mailto:{{ site.email }}">
                <svg class="svg-icon">
                  <use xlink:href="{{ '/assets/minima-social-icons.svg#quora' | relative_url }}"></use>
                </svg>
                
                <span class="">Email</span></a></li>
  {%- endif -%}


  <!-- Quora Account -->
  {%- if site.quora_username -%}
    <li>
      <a href="https://www.quora.com/profile/{{ site.quora_username| cgi_escape | escape }}">
        <svg class="svg-icon">
          <use xlink:href="{{ '/assets/minima-social-icons.svg#quora' | relative_url }}"></use>
        </svg>

        <span class="username">Quora</span>
      </a>
    </li>
  {%- endif -%}


  <!-- Goodreads account -->
  {%- if site.goodreads_username -%}
    <li>
      <a href="https://www.goodreads.com/{{ site.goodreads_username| cgi_escape | escape }}">
        <svg class="svg-icon">
          <use xlink:href="{{ '/assets/minima-social-icons.svg#goodreads' | relative_url }}"></use>
        </svg> 

        <span class="username">Goodreads</span>
      </a>
    </li>
  {%- endif -%}


  <!-- Github Account -->
  {%- if site.github_username -%}
    <li>
      <a href="https://github.com/{{ site.github_username| cgi_escape | escape }}">
        <svg class="svg-icon">
          <use xlink:href="{{ '/assets/minima-social-icons.svg#github' | relative_url }}"></use>
        </svg>

        <span class="username">GitHub</span>
      </a>
    </li>
  {%- endif -%}


  <!-- Linkedin -->
  {%- if site.linkedin_username -%}
    <li>
      <a href="https://www.linkedin.com/in/{{ site.linkedin_username| cgi_escape | escape }}">
        <svg class="svg-icon">
          <use xlink:href="{{ '/assets/minima-social-icons.svg#linkedin' | relative_url }}"></use>
        </svg>

        <span class="username">LinkedIn</span>
      </a>
    </li>
  {%- endif -%}


<!-- Stackoverflow account -->
  {%- if site.stackoverflow_usernum -%}
    {% capture usernum%}{{site.stackoverflow_usernum}}{%endcapture%}
    <li>
      <a href="https://stackoverflow.com/users/{{ usernum | escape }}">
        <svg class="svg-icon">
          <use xlink:href="{{ '/assets/minima-social-icons.svg#googleplus' | relative_url }}"></use>
        </svg>

        <span class="username">Stackoverflow</span>
      </a>
    </li>
  {%- endif -%}

</div>

<div class="banner-display banner-blue">
  <h2>TimeLine</h2>
    The most important events of my life, in chronological order.
    Coming soon!
</div>