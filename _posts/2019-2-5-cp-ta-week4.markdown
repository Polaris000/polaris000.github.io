---
layout: post
title:  "Intro to Programming Teaching Assistant --- week4"
date:   2019-2-5 13:29:30 +0530
tags: [ComputerProgrammingTA]
comments: true
mathjax: true
permalink: blog/cp_ta_week4
toc: true
---

### Agenda
Converting between different number systems  
IEEE 754 32 bit format for floats
basics of operator associativity  

## Notes
- ### Why is a = (x + i) ++ undefined?
	- ### Reason
	- Increment / decrement operators work only on l-values. 
		 Read  [this](https://stackoverflow.com/questions/52867017/why-is-the-expression-c-ab-not-allowed-in-c)
		 
$ \\ $
	
- ### Converting recurring decimals to binary using ieee format
	- ### Fix
		- Just consider enough bits in the fractional part so that all 23 bits are covered in the final result
		- Example: -31.325
		- 2. Convert -31.325 to IEEE 32 bit floating point representation				Convert the fractional part to binary(by repeated multiplication with 2):0.0101 0011 0011 0011 0011 0011 (here 0011 is recurring)
				Express the combined result to so there is only 1 non-zero integer to the left:
				1.1111 0101 0011 0011 0011 0011 0011 × 24. 



$ \\ $

- ### Working of comma operators
	- Read [this](https://stackoverflow.com/questions/52550/what-does-the-comma-operator-do) and [this](https://www.geeksforgeeks.org/a-comma-operator-question/)

$ \\ $

