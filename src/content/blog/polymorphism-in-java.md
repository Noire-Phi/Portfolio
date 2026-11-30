---
# DRAFT written as a starting point: read it, rewrite it in your own words, check every claim,
# then set draft: false. Shown only in `npm run dev` until then.
title: Explaining polymorphism with a Java example
description: 'One variable, many behaviors: how Java decides which method to run, shown with a small Shape example.'
pubDate: 2026-11-30
tags: [java, oop]
draft: true
---

Polymorphism means "many forms". In Java it lets one piece of code work with different kinds
of objects, and each object does the right thing in its own way.

## A small example

```java
abstract class Shape {
    abstract double area();
}

class Circle extends Shape {
    private final double radius;
    Circle(double radius) { this.radius = radius; }

    @Override
    double area() { return Math.PI * radius * radius; }
}

class Rectangle extends Shape {
    private final double width, height;
    Rectangle(double width, double height) { this.width = width; this.height = height; }

    @Override
    double area() { return width * height; }
}
```

Now one loop handles every shape:

```java
List<Shape> shapes = List.of(new Circle(2), new Rectangle(3, 4));

for (Shape s : shapes) {
    System.out.println(s.area());   // Circle's area() or Rectangle's, chosen at runtime
}
```

The variable `s` has the type `Shape`, but Java looks at the real object when the program
runs and calls that object's `area()`. This is called **dynamic dispatch**.

## Why it matters

- **Adding a new shape needs no change to the loop.** Write a `Triangle` that extends `Shape`
  and the loop just works. Code that is open to extension and closed to modification is easier
  to maintain.
- **Callers depend on the abstraction**, not on each concrete class, so they stay simple.

## What to add

TODO: your own takeaway, for example how this differs from method _overloading_, or where you
used it in a project.
