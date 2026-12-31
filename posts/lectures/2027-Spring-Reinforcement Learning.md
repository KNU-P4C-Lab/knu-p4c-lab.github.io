---
code: "238040"
year: "2027"
semester: spring
division: "1 Div."
title: "Reinforcement Learning"
types: major
active: true
description: "Reinforcement learning (RL) is one of the popular machine learning paradigms for solving sequential decision-making problems. In this paradigm, agents learn the optimal policies by repeatedly interacting with an environment to maximize (cumulative) rewards. This courses will cover the foundational concepts of RL, including state-action-reward pairs, the Markov decision process, and exploration versus exploitation. In addition, we will learn key RL algorithms, such as the Monte Carlo method, temporal difference learning, function approximation, and policy gradients. Furthermore, you will work on a small team project to implement an RL agent to solve problems with different difficulties, from simple to complex ones."
---

# Instruction
## Course Staff
* Lecturer: Woohyeok Choi
  * Office: #407, College of Engineering #6
  * Mail: woohyeok.choi@kangwon.ac.kr

## Time & Location
* Mon./Thu. 12:00 - 13:15, #606, College of Engineering #6

## Office Hours
* Tue. 13:00 - 15:00

## Textbook
* [Ri20] Reinforcement Learning: An Introduction, 2nd Ed., Richard S. Sutton and Andrew G. Barto, The MIT Press.

## Prerequisite
* Python Programming

## Grading Policy
### RL Competitions (80%)
* Round 0 (5%)
* Round 1 (25%)
* Round 2 (25%)
* Round 3 (25%)

### RL Competition Walkthrough (10%)
- After the RL competition, each student will give a short presentation walking us through their solution.
- Explain what you tried, why you made key decisions, and how you evaluated your model.
- The goal is to discourage students from having AI do the entire assignment and encourage students to share their know-how.

### Attendance (10%)
- 1% of credit is deducted for each absence or each 3-lateness
- At least 11-Absence = F grade

# Schedule
## Week 01
### March 04 — Overview & Logistics
* [Lecture]()

### March 08 — Basic Math
* [Lecture]()

---

## Week 02
### March 11 — Introduction to Reinforcement Learning
* [Lecture]()
* Reference
  * [Ri20] Chap. 1

### March 15 — Multi-Armed Bandits
* [Lecture]()
* Reference
  * [Ri20] Chap. 2
---

## Week 03
### March 18 — Bellman Equations
* [Lecture]()
* Reference
  * [Ri20] Chap. 3

### March 22 — Dynamic Programming
* [Lecture]()
* Reference
  * [Ri20] Chap. 4
---

## Week 04
### March 25 — Tutorial on Gymnasium & Dynamical Programming
* [Lecture]()
* (Announce) [RL Competition Round 0]()
  * Due: April 08


### March 29 — On-Policy Monte-Carlo Methods
* [Lecture]()
* Reference
  * [Ri20] Chap. 5
---

## Week 05
### April 01 — Off-Policy Monte-Carlo Methods
* [Lecture]()
* Reference
  * [Ri20] Chap. 5

### April 05 — Temporal Difference Learning
* [Lecture]()
* Reference
  * [Ri20] Chap. 6, 7

---
## Week 06
### April 08 — RL Competition Round 0
* [Leaderboard]()
* (Announce) [RL Competition Round 1]()
  * Due: April 26
  
### April 12 — Practice on Monte Carlo Methods & Temporal Difference Learning
* [Lecture]()
---

## Week 07
### April 15 — Linear Function Approximation
* [Lecture]()
* Reference
    * [Ri20] Chap. 9 - 10

### April 19 — Nonlinear Function Approximation
* [Lecture]()
* Reference
  * [Ge23] Chap. 10, 11, 14
  * [Ri20] Chap. 9 - 10
---

## Week 08
### April 22 — Practice on Function Approximation
* [Lectures](https://colab.research.google.com/drive/1jL-iCiFOoBB0CDO282cMRo9zt56xGPI8?usp=drive_link)
* Reference
    * [Ge23] Chap. 10, 11, 14
    * [Ri20] Chap. 9 - 10

### April 26 — RL Competition Round 1
* [Leaderboard]()

---

## Week 09
### April 29 — RL Competition Round 1 Walkthrough
* (Announce) [RL Competition Round 2]()
  * Due: May 20

### May 03 — Labor's Day
* No Class

---

## Week 10
### May 06 — Deep Q-Network
* [Lecture]()
* Reference
    * [Ri20] Chap. 11
    * Volodymyr Mnih, Koray Kavukcuoglu, David Silver et al. “Human-level control through deep reinforcement learning”. Nature 518, 529–533 (2015). 

### May 10 — Policy Gradient Methods
* [Lecture]()
* Reference
    * [Ri20] Chap. 13
---

## Week 11
### May 13 — Budda's Day
* No Class

    
### May 17 — Practice on Policy Gradient Methods
* [Lecture]()
* Reference
    * [Ri20] Chap. 13
---

## Week 12
### May 20 — RL Competition Round 2
* [Leaderboard]()

### May 24 — RL Competition Round 2 Walkthrough
* (Announce) [RL Competition Round 3]()
  * Due: June 14
---

## Week 13
### May 27 — Advanced Topics: Extensions of DQN 
* [Lecture]()
* Reference
  * Hado van Hasselt, Arthur Guez, David Silver. "Deep Reinforcement Learning with Double Q-Learning". In Proceedings of the AAAI Conference on Artificial Intelligence, 2094–2100 (2016). 
  * Tom Schaul, John Quan, Ioannis Antonoglou, David Silver. "Prioritized Experience Replay." arXiv preprint arXiv:1511.05952 (2015).
  * Ziyu Wang, Tom Schaul, Matteo Hessel, Hado Hasselt, Marc Lanctot, Nando Freitas. "Dueling network architectures for deep reinforcement learning." In Proceedings of The 33rd International Conference on Machine Learning, PMLR 48:1995-2003 (2016). 
  
### May 31 — Advanced Topics: Deterministic Policy Gradient Methods
* [Lecture]()
* Reference
   * Timothy P. Lillicrap, Jonathan J. Hunt, Alexander Pritzel, Nicolas Heess, Tom Erez, Yuval Tassa, David Silver, Daan Wierstra. "Continuous control with deep reinforcement learning." arXiv preprint arXiv:1509.02971 (2015). 
   * Scott Fujimoto, Herke Hoof, David Meger. "Addressing function approximation error in actor-critic methods." In Proceedings of the 35th International Conference on Machine Learning, PMLR 80:1587-1596 (2018). 
 
---

## Week 14
### June 03 — Advanced Topics: Entropy Maximization
* [Lecture]()
* Reference
    * Tuomas Haarnoja, Aurick Zhou, Pieter Abbeel, Sergey Levine. "Soft Actor-Critic: Off-Policy Maximum Entropy Deep Reinforcement Learning with a Stochastic Actor." In Proceedings of the 35th International Conference on Machine Learning, PMLR 80:1861-1870 (2018). 
    * Tuomas Haarnoja, Aurick Zhou, Kristian Hartikainen, George Tucker, Sehoon Ha, Jie Tan, Vikash Kumar. "Soft actor-critic algorithms and applications." arXiv preprint arXiv:1812.05905 (2018). 


### June 07 — Advanced Topics: Trust Region Constraint Methods
* [Lecture]()
* Reference
    * John Schulman, Sergey Levine, Pieter Abbeel, Michael Jordan, and Philipp Moritz. "Trust region policy optimization." In International conference on machine learning, pp. 1889-1897. PMLR (2015). — Focus on Final Competition
---

## Week 15
### June 10 — Advanced Topics: Proximal Policy Optimization
* [Lecture]()
* Reference
    * John Schulman, Filip Wolski, Prafulla Dhariwal, Alec Radford, Oleg Klimov. "Proximal policy optimization algorithms." arXiv preprint arXiv:1707.06347 (2017). 
    * John Schulman, Philipp Moritz, Sergey Levine, Michael Jordan, Pieter Abbeel. "High-Dimensional Continuous Control Using Generalized Advantage Estimation." arXiv preprint arXiv:1506.02438 (2018). 

### June 14 — RL Competition Round 3
* [Leaderboard]()

---
  
## Week 16
### June 17 — RL Competition Round 3 Walkthrough

### June 21 — Final Remark
* [Lecture]()
---
