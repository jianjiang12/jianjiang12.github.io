---
title: Machine learning for molecular dynamics
summary: We train models on first-principles calculations to follow larger groups of molecules for longer, from the first ice nucleus to a growing crystal.
channel: research
category: research
art: model
weight: 3
---

## Learning the forces between atoms

To simulate freezing, we need to know the force on each atom at every time step. Computing those forces directly from electronic structure becomes expensive as a crystal grows. A machine learning potential learns the relationship between atomic arrangements and their energies and forces from a set of first-principles calculations.

How do we check that the model can describe several forms of ice? In our [study of monolayer water](https://doi.org/10.1038/s41467-023-39829-z), we compressed and expanded five known ice structures and compared the model’s energies with density functional theory calculations. Where the curves disagreed, we checked which structures were missing from the training set and added new calculations.

## Models for different questions

The [two-dimensional ice repository](https://github.com/jianjiang12/MLP-for-2D-ices) contains atomic structures in LAMMPS format and two sets of models. The `MLP` directory accompanies the [study of protons in high-pressure ice](https://doi.org/10.1038/s41567-023-02341-8). The `MLP_TBI` directory contains the model used to study [how twisted bilayer ice grows](https://doi.org/10.1038/s41467-025-63833-0).

For a different atomic environment, the [hydrogen ion project](https://github.com/jianjiang12/MLP-for-H2-splitting) provides separate model weights and a Python script for simulations of ions crossing a carbon membrane.
