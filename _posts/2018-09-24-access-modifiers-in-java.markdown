---
layout: post
title:  "The Basics of Access Modifiers in Java"
date:   2018-09-24 13:29:30 +0530
categories: jekyll update
comments: true
mathjax: true
permalink: "/access_modifiers_java"
---
Another one of the courses I'm enrolled in is **Object Oriented Programming and Design**, which is taught in **java**. 

With java, one of the first things that comes to mind --- apart from coffee --- is the daunting list of keywords used before different java components like classes, interfaces and methods.

The 4 access modifiers used in java (version 10) are:
+ **public**
+ **protected**
+ **default**
+ **private**

First let me define an access modifier. 
An **access modifier** when applied on an a *java component* like a class **modifies the accessibility** of that component. Different access modifiers allow for different "visibility" types. In some places, access modifiers are also **referred to as access specifiers**, though the official documentation sticks to the former.

Moving on to the different kinds of modifiers...

### Private:
This is the access modifier with the **least visibility**.
Class members with this modifier **can only be accessed within that class** and nowhere else.
This is the reason why interfaces and classes can't be private. It would be impossible to work with a private class or interface, plus it doesn't make sense.

Example:
```java
class PrivateNumber
{
	private int x;
}

class Test
{
	public static void main(String[] args)
	{
		PrivateNumber num = new PrivateNumber();
		System.out.println(num.x);
	}
}
```
The output:
```bash
$javac Test.java
Test.java:11: error: x has private access in PrivateNumber
		System.out.println(num.x);
		                      ^
1 error
```

#### Solution:
Use a **getter method** to which returns the value of x
```java
class PrivateNumber
{
	private int x;
	
	public int getx()
	{
		return x;
	}
}

class Test
{
	public static void main(String[] args)
	{
		PrivateNumber num = new PrivateNumber();
		System.out.println(num.getx());
	}
}
```
The output:
```bash
$java Test
0
```