---
layout: post
title:  "Understanding Maximum Likelihood Estimation"
date:   2020-08-10 8:29:30 +0530
tags: [Misc]
comments: true
mathjax: true
permalink: "/blog/understanding_mle"
thumbnail: "/images/understandingmle/thumbnail.jpg"
toc: true
---


Maximum Likelihood Estimation, or MLE for short, is the process of estimating the parameters of a distribution, given a set of points, that maximize the likelihood of those points belonging to that distribution.

Simply put, when we perform MLE, we are trying to find the distribution that best fits our data.

MLE is a very prominent frequentist technique. Many conventional machine learning algorithms work with the principles of MLE. For example, the best-fit line in linear regression calculated using least squares is identical to the result of MLE.


## The likelihood function
Before we move forward, we need to understand the likelihood function.

The likelihood function helps us find the best parameters for our distribution. It can be defined as shown:
![](/images/understandingmle/genlikelihood.jpg)

where $\theta$ is the parameter to maximize, $x_1, x_2, ... x_n$ are observations for n random variables from a distribution and $f$ is the joint density function of our distribution with the parameter $\theta$.

The phrase "independent and identically distributed" is often used in statistics to talk about 

The pipe (" \| ") is often replaced by a semi-colon, since $\theta$ isn't a random variable, but an unknown parameter.

Of course, $\theta$ could also be a set of parameters ($\theta_0$, $\theta_1$, $\theta_2, .., \theta_n)$. For example, in the case of a normal distribution, we would have $\theta = (\mu, \sigma)$, with $\mu$ and $\sigma$ representing the two parameters of our distribution. 


## Intuition

Likelihood is often interchangeably used with probability, but they are not the same. Likelihood is not a probability density function, meaning that integrating over a specific interval would not result in a "probability" over that interval. Rather, it talks about how likely a distribution with certain values for its parameters fits our data.

![](/images/understandingmle/mlegenimage.png)

Looking at it this way, we can say that likelihood is how likely the distribution fits of given data for variable values of its parameters.
So, if $L(\theta_1 | x)$ is greater than $L(\theta_2 |  x)$, the distribution with parameter value as $\theta_1$ fits our data better than one with parameter value as $\theta_2$.


## Process
To reiterate, we're looking for the parameter(or parameters, as the case may be) that maximize our likelihood function. How do we do that?

To simplify our calculations, lets assume that our data is independently and identically distributed, or i.i.d, meaning that observations are independent of each other and that they can be quantified in the same way, which basically means that all points are from the same distribution.

The i.i.d assumption allows us to easily calculate the cumulative likelihood considering all data points as a product of individual likelihoods.

Also, most likelihood functions have a single maxima, allowing us to simply equate the derivate to 0 to get the value of our parameter. If multiple maxima exist, we would need to look at the global maxima to get our answer.

## An Example
To understand the math behind MLE, let's try a simple example. We'll derive the value of the exponential distribution's parameter corresponding to the maximum likelihood value.

### The Exponential Distribution
The exponential distribution is a continuous probability distribution used to measure inter-event time.

![](/images/understandingmle/expodist.png)

It has a single parameter, called $\lambda$ by convention.

Its mean and variance is $\frac{1}{\lambda}$ and $\frac{1}{\lambda^2}$ respectively.

The probability density function for the exponential distribution is as shown below.

![](/images/understandingmle/pdfexpo.jpg)

There's a single parameter lambda. Let's calculate its value, given n random points x1 to xn.

As discussed earlier, we know that the likelihood for a given point xi is given by the following:

<!-- $$L(\lambda | x_1) = f(x_1 | \lambda)$$

$$f(x_1 | \lambda) = f(x_1)$$ -->

![](/images/understandingmle/lambda_x_1_equals_f_x1_lambda.png)

We calculate the likelihood for each of our n points.
![](/images/understandingmle/likelihoods.jpg)

To joint likelihood for all n points would just be the product of their individual likelihoods, since we are considering independent and identically distributed points.

![](/images/understandingmle/likelihoodnpoints.jpg)

### The log-likelihood

Our next step would be to find the derivative of our likelihood function and set it to 0, since we want to find the value of our distribution parameter (in this case, lambda) which gives the maximum likelihood.

![](/images/understandingmle/derivativeto0.jpg)

Since the derivatives of both functions and those of their logarithms have the same stationary points (derivate equates to 0), we can simplify our calculations by considering the logarithm of our likelihood function.

The product of small probabilities, as is the case in calculating the likelihood over several data points, can also lead to numerical underflow, giving us another reason to prefer working with the "sum of logs" rather than "products".

![](/images/understandingmle/loglikelihood.jpg)


Simplifying our result, we get:
![](/images/understandingmle/loglikelihoodfinal.jpg)

### The derivative
Lets now differentiate $\log L(\lambda | x_1, x_2, ...x_n)$ with respect to $\lambda$.


![](/images/understandingmle/derivativeto0rhs.jpg)
![](/images/understandingmle/secondlaststep.jpg)


Simplying this further, we get the following relation for $\lambda$.
<!-- ![](/images/understandingmle/mlelambda.jpg) -->


<!-- $$ \lambda = \frac{n}{x_1 + x_2 + ... +  x_n} $$
 -->
![](/images/understandingmle/finalstep.png)



## Conclusion
So the value of $\lambda$ that maximizes likelihood can be calculated using the above relation. Similar calculations can be done for other continuous and even discrete distributions.

In distributions with multiple parameters, like the normal distribution, we consider each one in turn, keeping the others constant.

MLE isn't the only technique which helps us do this. Other techniques include Maximum A Priori Estimation (MAP) which uses prior data as well, Expectation Maximization which handles latent variables (those unobservable variables which have an effect on present variables) and K-L Divergence.


