---
layout: post
title:  "Modeling XOR using perceptrons"
date:   2020-03-09 8:29:30 +0530
tags: [Misc]
comments: true
mathjax: true
permalink: "/blog/xor_perceptron"
thumbnail: "/images/SingleLayerNetwork.png"
toc: true
---

A perceptron is basically a single-layered neural network. The main reason behind ...


## Introduction

## Properties

## Training

## 2d XOR
As mentioned above, a perceptron can only converge on linearly separable data. Therefore, it isn't capable of learning the XOR function in 2D. The graph below will help visualize this situation better.
![](/images/2dxor.png)

The two classes: Class 0 (shaded green) and Class 1 (shaded red) represent the expected outputs of the XOR operator.
The points (0, 0) and (1, 1) return 0 and are thus placed in class 0. The same logic follows for the remaining two points.

It is clear that a single perceptron will not serve our purpose: the classes are not linearly separable. This is where the Multi-layered Perceptron (MLP) comes into the picture.

An MLP can have hidden layers. Hidden layers are those with nodes other than the input and output nodes. The hidden layer allows for non-linearity, allowing us to model non-linear functions, like the XOR operator.

Let's add another layer to our perceptron.
It looks something like this now.
![](/images/mlp.png)

### Training



3d XOR
