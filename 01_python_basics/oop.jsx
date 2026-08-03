import { useState, useEffect, useRef } from "react";

const CURRICULUM = [
  {
    day: 1,
    title: "Day 1 — Foundations to Intermediate",
    color: "#1D9E75",
    modules: [
      {
        id: "1-1",
        level: "Beginner",
        levelColor: "#0F6E56",
        levelBg: "#E1F5EE",
        title: "What is OOP & Why It Matters",
        icon: "🧱",
        duration: "30 min",
        concepts: ["Objects & Classes", "Real-world modeling", "Procedural vs OOP"],
        code: `# Everything in Python is an object!
# Let's model a real-world concept

# Procedural approach (old way)
dog_name = "Rex"
dog_age = 3
dog_breed = "Labrador"

def dog_bark(name):
    print(f"{name} says: Woof!")

dog_bark(dog_name)  # Rex says: Woof!

# OOP approach (better way)
class Dog:
    def __init__(self, name, age, breed):
        self.name = name
        self.age = age
        self.breed = breed
    
    def bark(self):
        print(f"{self.name} says: Woof!")
    
    def describe(self):
        print(f"{self.name} is a {self.age}yr old {self.breed}")

# Create instances (objects)
rex = Dog("Rex", 3, "Labrador")
bella = Dog("Bella", 5, "Poodle")

rex.bark()       # Rex says: Woof!
bella.describe() # Bella is a 5yr old Poodle`,
        explanation: "OOP lets you model real-world entities as objects that bundle data (attributes) and behavior (methods) together. Instead of scattered variables and functions, you create self-contained, reusable blueprints called classes.",
        quiz: {
          question: "What is the difference between a class and an object?",
          options: ["A class is an instance of an object", "A class is a blueprint; an object is an instance of that blueprint", "They are the same thing", "An object defines behavior; a class stores data"],
          answer: 1
        }
      },
      {
        id: "1-2",
        level: "Beginner",
        levelColor: "#0F6E56",
        levelBg: "#E1F5EE",
        title: "Classes, __init__, and self",
        icon: "🔧",
        duration: "45 min",
        concepts: ["Constructor method", "Instance attributes", "self keyword", "Methods"],
        code: `class BankAccount:
    # Class attribute (shared by ALL instances)
    bank_name = "PyBank"
    interest_rate = 0.03
    
    def __init__(self, owner, balance=0):
        # Instance attributes (unique to each object)
        self.owner = owner
        self.balance = balance
        self.transactions = []
    
    def deposit(self, amount):
        if amount > 0:
            self.balance += amount
            self.transactions.append(f"+${amount}")
            return f"Deposited ${amount}. New balance: ${self.balance}"
        return "Invalid amount"
    
    def withdraw(self, amount):
        if 0 < amount <= self.balance:
            self.balance -= amount
            self.transactions.append(f"-${amount}")
            return f"Withdrew ${amount}. New balance: ${self.balance}"
        return "Insufficient funds"
    
    def get_statement(self):
        print(f"=== {self.bank_name} Statement ===")
        print(f"Account owner: {self.owner}")
        for t in self.transactions:
            print(f"  {t}")
        print(f"Balance: ${self.balance}")

# Usage
alice = BankAccount("Alice", 1000)
bob = BankAccount("Bob")

alice.deposit(500)
alice.withdraw(200)
alice.get_statement()

# Class attribute is shared
print(BankAccount.interest_rate)  # 0.03
print(alice.interest_rate)        # 0.03 (same!)`,
        explanation: "__init__ is the constructor — it runs automatically when you create an object. 'self' refers to the specific instance being created. Class attributes are shared across all instances; instance attributes (set with self.x) are unique to each object.",
        quiz: {
          question: "What does 'self' refer to in a Python class method?",
          options: ["The class itself", "The current instance of the class", "The parent class", "A static reference"],
          answer: 1
        }
      },
      {
        id: "1-3",
        level: "Beginner",
        levelColor: "#0F6E56",
        levelBg: "#E1F5EE",
        title: "Encapsulation & Access Control",
        icon: "🔒",
        duration: "40 min",
        concepts: ["Public attributes", "Private attributes (_)", "Name mangling (__)", "Properties & getters/setters"],
        code: `class Person:
    def __init__(self, name, age, ssn):
        self.name = name          # Public
        self._age = age           # Protected (convention)
        self.__ssn = ssn          # Private (name mangling)
    
    # Property: access like attribute, but with logic
    @property
    def age(self):
        return self._age
    
    @age.setter
    def age(self, value):
        if not isinstance(value, int) or value < 0:
            raise ValueError("Age must be a positive integer")
        self._age = value
    
    @property
    def ssn(self):
        # Show only last 4 digits
        return f"***-**-{self.__ssn[-4:]}"
    
    def __repr__(self):
        return f"Person(name={self.name!r}, age={self._age})"

p = Person("Alice", 30, "123-45-6789")
print(p.name)    # Alice (public)
print(p.age)     # 30 (via property)
print(p.ssn)     # ***-**-6789 (protected!)

p.age = 31       # Uses setter with validation
# p.age = -5    # Raises ValueError!

# Private name mangling
# print(p.__ssn)  # AttributeError!
print(p._Person__ssn)  # "123-45-6789" (bypasses, but don't!)

print(repr(p))   # Person(name='Alice', age=31)`,
        explanation: "Encapsulation hides internal data to prevent misuse. Python uses conventions: single underscore (_) = 'protected' (please don't touch), double underscore (__) = truly private via name mangling. @property lets you add logic to attribute access without changing the interface.",
        quiz: {
          question: "What happens when you use double underscores (__) before an attribute name?",
          options: ["It becomes completely inaccessible", "Python applies name mangling, making it harder to access externally", "It becomes a class attribute", "It is deleted when the object is destroyed"],
          answer: 1
        }
      },
      {
        id: "1-4",
        level: "Intermediate",
        levelColor: "#185FA5",
        levelBg: "#E6F1FB",
        title: "Inheritance & Method Overriding",
        icon: "🧬",
        duration: "60 min",
        concepts: ["Single inheritance", "super()", "Method overriding", "isinstance() & issubclass()"],
        code: `class Animal:
    def __init__(self, name, sound):
        self.name = name
        self.sound = sound
        self.energy = 100
    
    def speak(self):
        return f"{self.name} says {self.sound}!"
    
    def eat(self, food):
        self.energy += 10
        return f"{self.name} eats {food}. Energy: {self.energy}"
    
    def __str__(self):
        return f"{self.__class__.__name__}(name={self.name})"

class Dog(Animal):  # Dog inherits from Animal
    def __init__(self, name, breed):
        super().__init__(name, "Woof")  # Call parent __init__
        self.breed = breed
        self.tricks = []
    
    def learn_trick(self, trick):
        self.tricks.append(trick)
        return f"{self.name} learned: {trick}!"
    
    def perform(self):
        if self.tricks:
            return f"{self.name} performs: {', '.join(self.tricks)}"
        return f"{self.name} knows no tricks yet"
    
    # Override parent method
    def speak(self):
        base = super().speak()  # Get parent behavior
        return f"{base} *wags tail*"

class Cat(Animal):
    def __init__(self, name, indoor=True):
        super().__init__(name, "Meow")
        self.indoor = indoor
    
    def speak(self):
        if self.energy > 50:
            return f"{self.name} says Meow!"
        return f"{self.name} ignores you..."

# Usage
dog = Dog("Rex", "Labrador")
cat = Cat("Whiskers")

print(dog.speak())           # Rex says Woof! *wags tail*
dog.learn_trick("sit")
dog.learn_trick("roll over")
print(dog.perform())

print(cat.speak())           # Whiskers says Meow!

# Inheritance checks
print(isinstance(dog, Dog))     # True
print(isinstance(dog, Animal))  # True (!)
print(issubclass(Dog, Animal))  # True`,
        explanation: "Inheritance lets a child class reuse code from a parent class. super() calls the parent's implementation. Method overriding lets you customize inherited behavior. Python uses isinstance() to check if an object is an instance of a class OR any of its subclasses.",
        quiz: {
          question: "What does super().__init__() do in a child class?",
          options: ["Creates a new parent object", "Calls the parent class's __init__ to initialize inherited attributes", "Prevents the child from having its own __init__", "Deletes the parent's attributes"],
          answer: 1
        }
      },
      {
        id: "1-5",
        level: "Intermediate",
        levelColor: "#185FA5",
        levelBg: "#E6F1FB",
        title: "Polymorphism & Duck Typing",
        icon: "🦆",
        duration: "45 min",
        concepts: ["Polymorphism", "Duck typing", "Method overloading patterns", "Abstract-like behavior"],
        code: `# Polymorphism: same interface, different behavior
class Shape:
    def area(self):
        raise NotImplementedError("Subclass must implement area()")
    
    def perimeter(self):
        raise NotImplementedError("Subclass must implement perimeter()")
    
    def describe(self):
        return (f"{self.__class__.__name__}: "
                f"area={self.area():.2f}, "
                f"perimeter={self.perimeter():.2f}")

class Circle(Shape):
    def __init__(self, radius):
        self.radius = radius
    
    def area(self):
        import math
        return math.pi * self.radius ** 2
    
    def perimeter(self):
        import math
        return 2 * math.pi * self.radius

class Rectangle(Shape):
    def __init__(self, width, height):
        self.width = width
        self.height = height
    
    def area(self):
        return self.width * self.height
    
    def perimeter(self):
        return 2 * (self.width + self.height)

class Triangle(Shape):
    def __init__(self, a, b, c):
        self.a, self.b, self.c = a, b, c
    
    def area(self):
        s = self.perimeter() / 2
        return (s*(s-self.a)*(s-self.b)*(s-self.c)) ** 0.5
    
    def perimeter(self):
        return self.a + self.b + self.c

# Polymorphic function — works with ANY shape!
def print_shape_info(shape):
    print(shape.describe())

shapes = [Circle(5), Rectangle(4, 6), Triangle(3, 4, 5)]
for shape in shapes:
    print_shape_info(shape)  # Each behaves differently!

# Duck Typing: "If it quacks like a duck..."
class Duck:
    def quack(self): return "Quack!"
    def walk(self): return "Waddle waddle"

class Person:
    def quack(self): return "I'm quacking like a duck!"
    def walk(self): return "Walking normally"

def make_it_quack(duck_like):  # No type checking!
    print(duck_like.quack())

make_it_quack(Duck())    # Quack!
make_it_quack(Person())  # I'm quacking like a duck!`,
        explanation: "Polymorphism means different objects can respond to the same interface in different ways. Python's 'duck typing' means you don't check what type something is — if it has the method you need, use it. This enables extremely flexible, loosely coupled code.",
        quiz: {
          question: "What is duck typing in Python?",
          options: ["A type system for bird-related classes", "Using type() to check if something is a duck", "If an object has the needed methods/attributes, it can be used regardless of its actual type", "A pattern where all classes must inherit from Duck"],
          answer: 2
        }
      },
      {
        id: "1-6",
        level: "Intermediate",
        levelColor: "#185FA5",
        levelBg: "#E6F1FB",
        title: "Special (Dunder) Methods",
        icon: "⚡",
        duration: "50 min",
        concepts: ["__str__ & __repr__", "__len__, __getitem__", "__add__, __eq__", "__enter__ & __exit__ (Context Managers)"],
        code: `class Vector:
    def __init__(self, x, y, z=0):
        self.x = x
        self.y = y
        self.z = z
    
    def __repr__(self):
        return f"Vector({self.x}, {self.y}, {self.z})"
    
    def __str__(self):
        return f"({self.x}i + {self.y}j + {self.z}k)"
    
    def __add__(self, other):
        return Vector(self.x+other.x, self.y+other.y, self.z+other.z)
    
    def __sub__(self, other):
        return Vector(self.x-other.x, self.y-other.y, self.z-other.z)
    
    def __mul__(self, scalar):  # v * 2
        return Vector(self.x*scalar, self.y*scalar, self.z*scalar)
    
    def __rmul__(self, scalar): # 2 * v
        return self.__mul__(scalar)
    
    def __abs__(self):  # |v| magnitude
        return (self.x**2 + self.y**2 + self.z**2) ** 0.5
    
    def __eq__(self, other):
        return (self.x == other.x and 
                self.y == other.y and 
                self.z == other.z)
    
    def __len__(self):
        return 3  # 3D vector
    
    def dot(self, other):
        return self.x*other.x + self.y*other.y + self.z*other.z

v1 = Vector(1, 2, 3)
v2 = Vector(4, 5, 6)

print(v1)          # (1i + 2j + 3k)
print(repr(v1))    # Vector(1, 2, 3)
print(v1 + v2)     # (5i + 7j + 9k)
print(v1 * 3)      # (3i + 6j + 9k)
print(3 * v1)      # (3i + 6j + 9k) via __rmul__
print(abs(v1))     # 3.7416...
print(v1.dot(v2))  # 32
print(len(v1))     # 3

# Context Manager
class DatabaseConnection:
    def __init__(self, db_name):
        self.db_name = db_name
    
    def __enter__(self):
        print(f"Connecting to {self.db_name}...")
        return self  # 'as' target
    
    def __exit__(self, exc_type, exc_val, exc_tb):
        print(f"Closing {self.db_name} connection")
        return False  # Don't suppress exceptions

with DatabaseConnection("mydb") as db:
    print(f"Using {db.db_name}")
# Auto-closes even if error occurs!`,
        explanation: "Dunder (double underscore) methods let your objects integrate with Python's syntax. __add__ enables +, __len__ enables len(), __enter__/__exit__ enable with statements. These make your classes feel like built-in Python types.",
        quiz: {
          question: "To use the 'with' statement (context manager), which methods must you implement?",
          options: ["__start__ and __stop__", "__open__ and __close__", "__enter__ and __exit__", "__begin__ and __end__"],
          answer: 2
        }
      }
    ]
  },
  {
    day: 2,
    title: "Day 2 — Advanced to PhD Level",
    color: "#534AB7",
    modules: [
      {
        id: "2-1",
        level: "Advanced",
        levelColor: "#534AB7",
        levelBg: "#EEEDFE",
        title: "Abstract Base Classes & Interfaces",
        icon: "📐",
        duration: "50 min",
        concepts: ["abc module", "@abstractmethod", "ABCMeta", "Interface simulation"],
        code: `from abc import ABC, abstractmethod
from typing import Protocol, runtime_checkable

# Abstract Base Class
class DataProcessor(ABC):
    @abstractmethod
    def load(self, source: str) -> list:
        """Load data from source."""
        ...
    
    @abstractmethod
    def process(self, data: list) -> list:
        """Transform the data."""
        ...
    
    @abstractmethod
    def save(self, data: list, dest: str) -> bool:
        """Save processed data."""
        ...
    
    # Concrete method available to all subclasses
    def run_pipeline(self, source: str, dest: str):
        print(f"Loading from {source}...")
        data = self.load(source)
        print(f"Processing {len(data)} records...")
        processed = self.process(data)
        print(f"Saving to {dest}...")
        return self.save(processed, dest)

class CSVProcessor(DataProcessor):
    def load(self, source):
        return [{"id": i, "value": i*2} for i in range(10)]
    
    def process(self, data):
        return [d for d in data if d["value"] > 5]
    
    def save(self, data, dest):
        print(f"Saved {len(data)} records to {dest}")
        return True

# Protocol (structural subtyping) — Python 3.8+
@runtime_checkable
class Drawable(Protocol):
    def draw(self) -> str: ...
    def get_color(self) -> str: ...

class Circle:
    def draw(self): return "Drawing circle"
    def get_color(self): return "red"

class Triangle:
    def draw(self): return "Drawing triangle"
    def get_color(self): return "blue"

def render(shape: Drawable):
    print(f"{shape.get_color()}: {shape.draw()}")

# Works without explicit inheritance!
render(Circle())    # red: Drawing circle
render(Triangle())  # blue: Drawing triangle

# Check at runtime
print(isinstance(Circle(), Drawable))  # True`,
        explanation: "Abstract Base Classes enforce interfaces — you can't instantiate them directly, and subclasses MUST implement all abstract methods. Python 3.8+ Protocols enable structural subtyping (like TypeScript interfaces) — no inheritance needed if an object has the right methods.",
        quiz: {
          question: "What happens if you try to instantiate a class that inherits from ABC but doesn't implement all abstract methods?",
          options: ["It creates an incomplete object", "It raises a TypeError", "It silently skips the abstract methods", "It calls the ABC's empty implementations"],
          answer: 1
        }
      },
      {
        id: "2-2",
        level: "Advanced",
        levelColor: "#534AB7",
        levelBg: "#EEEDFE",
        title: "Multiple Inheritance & MRO",
        icon: "🕸️",
        duration: "55 min",
        concepts: ["Multiple inheritance", "Method Resolution Order (MRO)", "C3 linearization", "Mixin pattern"],
        code: `# Mixins: small, focused behavior classes
class LoggingMixin:
    """Add logging to any class."""
    def log(self, msg: str, level: str = "INFO"):
        print(f"[{level}] {self.__class__.__name__}: {msg}")

class SerializationMixin:
    """Add JSON serialization."""
    def to_dict(self):
        return {k: v for k, v in self.__dict__.items()
                if not k.startswith('_')}
    
    def to_json(self):
        import json
        return json.dumps(self.to_dict(), default=str)

class ValidationMixin:
    """Add attribute validation."""
    _validators = {}
    
    def __setattr__(self, name, value):
        if name in self.__class__._validators:
            self.__class__._validators[name](value)
        super().__setattr__(name, value)

# Diamond problem — Python resolves with MRO
class A:
    def method(self): return "A"

class B(A):
    def method(self): return f"B -> {super().method()}"

class C(A):
    def method(self): return f"C -> {super().method()}"

class D(B, C):  # Multiple inheritance
    def method(self): return f"D -> {super().method()}"

d = D()
print(d.method())   # D -> B -> C -> A
print(D.__mro__)    # Shows resolution order
# D -> B -> C -> A -> object

# Real-world: combining mixins
class User(LoggingMixin, SerializationMixin):
    def __init__(self, name, email, role):
        self.name = name
        self.email = email
        self.role = role
    
    def login(self):
        self.log(f"{self.name} logged in")
        return f"Welcome, {self.name}!"

user = User("Alice", "alice@example.com", "admin")
user.login()                 # [INFO] User: Alice logged in
print(user.to_json())       # {"name": "Alice", ...}
print(User.__mro__)         # User -> LoggingMixin -> SerializationMixin -> object`,
        explanation: "Python resolves multiple inheritance using C3 linearization (MRO — Method Resolution Order). super() follows the MRO, not just the immediate parent. Mixins are a powerful pattern: small classes that add specific behaviors and are combined via multiple inheritance.",
        quiz: {
          question: "In Python's MRO for 'class D(B, C)', where B and C both inherit from A, what order does Python search for methods?",
          options: ["D → A → B → C", "D → B → C → A → object", "D → C → B → A → object", "D → B → A → C → object"],
          answer: 1
        }
      },
      {
        id: "2-3",
        level: "Advanced",
        levelColor: "#534AB7",
        levelBg: "#EEEDFE",
        title: "Metaclasses & Class Creation",
        icon: "🧠",
        duration: "70 min",
        concepts: ["type() as metaclass", "Custom metaclasses", "__new__ vs __init__", "Class decorators"],
        code: `# type() is the metaclass of all classes
print(type(int))    # <class 'type'>
print(type(str))    # <class 'type'>

# Dynamic class creation with type()
MyClass = type('MyClass', (object,), {
    'x': 42,
    'greet': lambda self: f"Hello from {self.__class__.__name__}"
})

obj = MyClass()
print(obj.x)        # 42
print(obj.greet())  # Hello from MyClass

# Custom metaclass
class SingletonMeta(type):
    """Metaclass that enforces Singleton pattern."""
    _instances = {}
    
    def __call__(cls, *args, **kwargs):
        if cls not in cls._instances:
            instance = super().__call__(*args, **kwargs)
            cls._instances[cls] = instance
        return cls._instances[cls]

class DatabasePool(metaclass=SingletonMeta):
    def __init__(self):
        self.connections = []
        print("Database pool created!")
    
    def add_connection(self, conn):
        self.connections.append(conn)

db1 = DatabasePool()  # "Database pool created!"
db2 = DatabasePool()  # No output — returns same instance!
print(db1 is db2)     # True — same object!

# Metaclass for validation
class ValidatedMeta(type):
    def __new__(mcs, name, bases, namespace):
        # Enforce all public methods have docstrings
        for key, value in namespace.items():
            if callable(value) and not key.startswith('_'):
                if not value.__doc__:
                    raise TypeError(
                        f"{name}.{key}() missing docstring!"
                    )
        return super().__new__(mcs, name, bases, namespace)

class MyAPI(metaclass=ValidatedMeta):
    def get_data(self):
        """Fetch and return data."""
        return []
    
    # def bad_method(self):   # Would raise TypeError!
    #     pass`,
        explanation: "Metaclasses are 'classes of classes' — they control how classes themselves are created. type() is Python's default metaclass. Custom metaclasses intercept class creation (__new__) to enforce patterns like Singleton, validate method signatures, auto-register subclasses, and more. Use sparingly — they add complexity.",
        quiz: {
          question: "What is a metaclass in Python?",
          options: ["A class with more than 3 parent classes", "A class that defines how other classes are created and behave", "A hidden base class for all objects", "A class that can only have static methods"],
          answer: 1
        }
      },
      {
        id: "2-4",
        level: "Advanced",
        levelColor: "#534AB7",
        levelBg: "#EEEDFE",
        title: "Descriptors & __slots__",
        icon: "🔬",
        duration: "60 min",
        concepts: ["Descriptor protocol", "__get__ __set__ __delete__", "Data vs non-data descriptors", "__slots__ optimization"],
        code: `# Descriptors implement attribute access protocol
class TypedField:
    """A descriptor that enforces type checking."""
    
    def __set_name__(self, owner, name):
        self.name = name
        self.private_name = f"_{name}"
    
    def __init__(self, expected_type, default=None):
        self.expected_type = expected_type
        self.default = default
    
    def __get__(self, obj, objtype=None):
        if obj is None:
            return self  # Accessed on class, not instance
        return getattr(obj, self.private_name, self.default)
    
    def __set__(self, obj, value):
        if not isinstance(value, self.expected_type):
            raise TypeError(
                f"{self.name} must be {self.expected_type.__name__}, "
                f"got {type(value).__name__}"
            )
        setattr(obj, self.private_name, value)
    
    def __delete__(self, obj):
        delattr(obj, self.private_name)

class Employee:
    # Descriptors at class level
    name = TypedField(str)
    age = TypedField(int, default=18)
    salary = TypedField(float)
    
    def __init__(self, name, age, salary):
        self.name = name      # Calls TypedField.__set__
        self.age = age
        self.salary = salary

emp = Employee("Alice", 30, 75000.0)
print(emp.name)    # Alice
print(emp.age)     # 30
# emp.age = "old"  # TypeError: age must be int!

# __slots__: memory optimization
class NormalPoint:
    def __init__(self, x, y):
        self.x = x
        self.y = y

class SlottedPoint:
    __slots__ = ('x', 'y')  # No __dict__!
    def __init__(self, x, y):
        self.x = x
        self.y = y

import sys
p1 = NormalPoint(1, 2)
p2 = SlottedPoint(1, 2)

print(sys.getsizeof(p1.__dict__))  # ~232 bytes overhead
# p2 has no __dict__ — ~40% less memory!
# Also faster attribute access!

# Benchmark with millions of objects
# Normal: ~56 bytes/obj, Slotted: ~32 bytes/obj`,
        explanation: "Descriptors implement __get__, __set__, __delete__ to customize attribute access at the class level. They power Python's @property, classmethod, staticmethod. __slots__ replaces the instance __dict__ with a fixed array, reducing memory by ~40% and speeding up attribute access — crucial for data-heavy applications.",
        quiz: {
          question: "What is the main benefit of using __slots__ in a class?",
          options: ["It prevents subclassing", "It reduces memory usage and speeds up attribute access", "It enables multiple inheritance", "It makes all attributes private"],
          answer: 1
        }
      },
      {
        id: "2-5",
        level: "PhD",
        levelColor: "#BA7517",
        levelBg: "#FAEEDA",
        title: "Design Patterns in Python OOP",
        icon: "🏗️",
        duration: "90 min",
        concepts: ["Factory & Abstract Factory", "Observer pattern", "Strategy pattern", "Decorator pattern (OOP)"],
        code: `from __future__ import annotations
from abc import ABC, abstractmethod
from typing import Callable, Any
from functools import wraps

# === STRATEGY PATTERN ===
class SortStrategy(ABC):
    @abstractmethod
    def sort(self, data: list) -> list: ...

class QuickSort(SortStrategy):
    def sort(self, data):
        return sorted(data)  # Simplified

class MergeSort(SortStrategy):
    def sort(self, data):
        return sorted(data, key=lambda x: x)

class DataAnalyzer:
    def __init__(self, strategy: SortStrategy):
        self._strategy = strategy
    
    @property
    def strategy(self): return self._strategy
    
    @strategy.setter
    def strategy(self, s: SortStrategy): self._strategy = s
    
    def analyze(self, data): return self._strategy.sort(data)

# === OBSERVER PATTERN ===
class EventSystem:
    def __init__(self):
        self._listeners: dict[str, list[Callable]] = {}
    
    def on(self, event: str):
        """Decorator to register event handlers."""
        def decorator(func: Callable):
            self._listeners.setdefault(event, []).append(func)
            return func
        return decorator
    
    def emit(self, event: str, **data):
        for listener in self._listeners.get(event, []):
            listener(**data)

app = EventSystem()

@app.on("user_login")
def send_welcome_email(user, timestamp):
    print(f"Email sent to {user} at {timestamp}")

@app.on("user_login")
def log_activity(user, timestamp):
    print(f"Logged: {user} logged in at {timestamp}")

@app.on("user_login")
def update_last_seen(user, timestamp):
    print(f"Updated last_seen for {user}")

app.emit("user_login", user="alice@ex.com", timestamp="2024-01-01")

# === DECORATOR PATTERN (OOP) ===
class Coffee:
    def cost(self) -> float: return 2.0
    def description(self) -> str: return "Coffee"

class CoffeeDecorator(Coffee):
    def __init__(self, coffee: Coffee):
        self._coffee = coffee
    def cost(self): return self._coffee.cost()
    def description(self): return self._coffee.description()

class Milk(CoffeeDecorator):
    def cost(self): return super().cost() + 0.5
    def description(self): return super().description() + " + Milk"

class Foam(CoffeeDecorator):
    def cost(self): return super().cost() + 0.3
    def description(self): return super().description() + " + Foam"

coffee = Foam(Milk(Milk(Coffee())))
print(coffee.description())  # Coffee + Milk + Milk + Foam
print(coffee.cost())         # 3.3`,
        explanation: "Design patterns are proven solutions to recurring OOP problems. Strategy enables swappable algorithms at runtime. Observer decouples event producers from consumers. Decorator wraps objects to extend behavior without subclassing. Python's dynamic nature often simplifies these vs Java/C++ implementations.",
        quiz: {
          question: "Which design pattern allows you to add behaviors to objects dynamically without modifying the original class?",
          options: ["Strategy", "Singleton", "Decorator", "Factory"],
          answer: 2
        }
      },
      {
        id: "2-6",
        level: "PhD",
        levelColor: "#BA7517",
        levelBg: "#FAEEDA",
        title: "Advanced Patterns: Dataclasses, Generics & Protocols",
        icon: "🎓",
        duration: "80 min",
        concepts: ["@dataclass", "Generic classes (TypeVar)", "Runtime Protocols", "Type narrowing"],
        code: `from dataclasses import dataclass, field, KW_ONLY
from typing import TypeVar, Generic, Iterator
from collections.abc import Sequence
import typing

# === DATACLASSES ===
@dataclass(frozen=True, order=True)  # Immutable + comparable
class Point:
    x: float
    y: float
    label: str = field(default="", compare=False)
    
    def distance_to(self, other: 'Point') -> float:
        return ((self.x - other.x)**2 + (self.y - other.y)**2) ** 0.5

@dataclass
class Config:
    host: str
    port: int = 8080
    _: KW_ONLY  # Everything after must be keyword-only
    debug: bool = False
    timeout: float = 30.0
    tags: list[str] = field(default_factory=list)

p1 = Point(0, 0, "origin")
p2 = Point(3, 4)
print(p1.distance_to(p2))  # 5.0
print(sorted([p2, p1]))    # Ordered by (x, y)

# === GENERIC CLASSES ===
T = TypeVar('T')
K = TypeVar('K')
V = TypeVar('V')

class Stack(Generic[T]):
    def __init__(self) -> None:
        self._items: list[T] = []
    
    def push(self, item: T) -> None:
        self._items.append(item)
    
    def pop(self) -> T:
        if not self._items:
            raise IndexError("Stack is empty")
        return self._items.pop()
    
    def peek(self) -> T:
        return self._items[-1]
    
    def __len__(self) -> int:
        return len(self._items)
    
    def __iter__(self) -> Iterator[T]:
        return iter(reversed(self._items))

# Type-safe stacks!
int_stack: Stack[int] = Stack()
int_stack.push(1)
int_stack.push(2)
print(int_stack.pop())  # 2 (int, type-checked)

str_stack: Stack[str] = Stack()
str_stack.push("hello")

# Generic cache
class Cache(Generic[K, V]):
    def __init__(self, max_size: int = 100):
        self._data: dict[K, V] = {}
        self._max_size = max_size
    
    def get(self, key: K) -> V | None:
        return self._data.get(key)
    
    def set(self, key: K, value: V) -> None:
        if len(self._data) >= self._max_size:
            oldest = next(iter(self._data))
            del self._data[oldest]
        self._data[key] = value

cache: Cache[str, list[int]] = Cache(max_size=50)
cache.set("primes", [2, 3, 5, 7, 11])
print(cache.get("primes"))  # [2, 3, 5, 7, 11]`,
        explanation: "Dataclasses auto-generate __init__, __repr__, __eq__ and more from type annotations — reducing boilerplate by 80%. Generic classes use TypeVar to write type-safe, reusable data structures. These combine with Protocols for structural typing, giving Python the expressiveness of languages like TypeScript while remaining Pythonic.",
        quiz: {
          question: "What does @dataclass(frozen=True) do?",
          options: ["Prevents the class from being subclassed", "Makes instances immutable (can't modify attributes after creation)", "Disables all methods", "Makes the class a singleton"],
          answer: 1
        }
      }
    ]
  }
];

const LevelBadge = ({ level, color, bg }) => (
  <span style={{
    background: bg,
    color: color,
    padding: "2px 10px",
    borderRadius: "12px",
    fontSize: "11px",
    fontWeight: 500,
    letterSpacing: "0.03em"
  }}>{level}</span>
);

const CodeBlock = ({ code }) => (
  <pre style={{
    background: "var(--surface-0)",
    border: "0.5px solid var(--border)",
    borderRadius: "8px",
    padding: "16px",
    overflowX: "auto",
    fontSize: "12px",
    lineHeight: 1.6,
    fontFamily: "var(--font-mono)",
    color: "var(--text-primary)",
    margin: 0,
    maxHeight: "340px"
  }}><code>{code}</code></pre>
);

const Quiz = ({ quiz, onAnswer }) => {
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSelect = (i) => {
    if (!submitted) setSelected(i);
  };

  const handleSubmit = () => {
    if (selected !== null) {
      setSubmitted(true);
      onAnswer(selected === quiz.answer);
    }
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <div style={{ fontSize: "13px", fontWeight: 500, color: "var(--text-primary)", marginBottom: "12px" }}>
        Knowledge Check
      </div>
      <div style={{ fontSize: "14px", color: "var(--text-secondary)", marginBottom: "12px" }}>
        {quiz.question}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        {quiz.options.map((opt, i) => {
          let bg = "var(--surface-1)";
          let border = "0.5px solid var(--border)";
          let color = "var(--text-primary)";
          if (submitted) {
            if (i === quiz.answer) { bg = "#E1F5EE"; border = "0.5px solid #1D9E75"; color = "#0F6E56"; }
            else if (i === selected && i !== quiz.answer) { bg = "#FCEBEB"; border = "0.5px solid #E24B4A"; color = "#A32D2D"; }
          } else if (i === selected) {
            bg = "#EEEDFE"; border = "0.5px solid #534AB7"; color = "#3C3489";
          }
          return (
            <button key={i} onClick={() => handleSelect(i)} style={{
              background: bg, border, borderRadius: "6px",
              padding: "10px 14px", textAlign: "left", cursor: submitted ? "default" : "pointer",
              color, fontSize: "13px", transition: "all 0.15s"
            }}>
              {String.fromCharCode(65 + i)}. {opt}
            </button>
          );
        })}
      </div>
      {!submitted && (
        <button onClick={handleSubmit} disabled={selected === null} style={{
          marginTop: "12px", padding: "8px 20px", background: selected !== null ? "#534AB7" : "var(--surface-1)",
          color: selected !== null ? "white" : "var(--text-muted)", border: "none",
          borderRadius: "6px", cursor: selected !== null ? "pointer" : "default",
          fontSize: "13px", fontWeight: 500
        }}>
          Submit Answer
        </button>
      )}
      {submitted && (
        <div style={{
          marginTop: "12px", padding: "10px 14px",
          background: selected === quiz.answer ? "#E1F5EE" : "#FCEBEB",
          borderRadius: "6px", fontSize: "13px",
          color: selected === quiz.answer ? "#0F6E56" : "#A32D2D"
        }}>
          {selected === quiz.answer ? "Correct!" : `Correct answer: ${String.fromCharCode(65 + quiz.answer)}. ${quiz.options[quiz.answer]}`}
        </div>
      )}
    </div>
  );
};

const AskClaude = ({ moduleTitle, code }) => {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  const askQuestion = async () => {
    if (!question.trim()) return;
    setLoading(true);
    setAnswer("");
    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-6",
          max_tokens: 1000,
          messages: [{
            role: "user",
            content: `You are a Python OOP tutor. The student is learning "${moduleTitle}". Here is the example code they're studying:\n\n${code}\n\nStudent question: ${question}\n\nAnswer concisely and clearly, with a short code example if helpful. No markdown headers.`
          }]
        })
      });
      const data = await response.json();
      const text = data.content?.map(b => b.text || "").join("") || "Sorry, couldn't get an answer.";
      setAnswer(text);
    } catch (e) {
      setAnswer("Error connecting to tutor. Please try again.");
    }
    setLoading(false);
  };

  return (
    <div style={{ marginTop: "20px", padding: "16px", background: "var(--surface-1)", borderRadius: "8px", border: "0.5px solid var(--border)" }}>
      <div style={{ fontSize: "13px", fontWeight: 500, color: "var(--text-primary)", marginBottom: "10px" }}>
        Ask the AI Tutor
      </div>
      <div style={{ display: "flex", gap: "8px" }}>
        <input
          value={question}
          onChange={e => setQuestion(e.target.value)}
          onKeyDown={e => e.key === "Enter" && askQuestion()}
          placeholder="Ask anything about this topic..."
          style={{ flex: 1, padding: "8px 12px", fontSize: "13px", borderRadius: "6px", border: "0.5px solid var(--border)", background: "var(--surface-2)", color: "var(--text-primary)" }}
        />
        <button onClick={askQuestion} disabled={loading || !question.trim()} style={{
          padding: "8px 16px", background: "#534AB7", color: "white",
          border: "none", borderRadius: "6px", cursor: "pointer",
          fontSize: "13px", fontWeight: 500, minWidth: "70px"
        }}>
          {loading ? "..." : "Ask"}
        </button>
      </div>
      {answer && (
        <div style={{ marginTop: "12px", fontSize: "13px", lineHeight: 1.7, color: "var(--text-primary)", whiteSpace: "pre-wrap" }}>
          {answer}
        </div>
      )}
    </div>
  );
};

export default function OOPCourse() {
  const [activeDay, setActiveDay] = useState(0);
  const [activeModule, setActiveModule] = useState(null);
  const [tab, setTab] = useState("code");
  const [completed, setCompleted] = useState({});
  const [quizResults, setQuizResults] = useState({});

  const day = CURRICULUM[activeDay];
  const mod = activeModule ? day.modules.find(m => m.id === activeModule) : null;
  const totalModules = CURRICULUM.reduce((a, d) => a + d.modules.length, 0);
  const completedCount = Object.keys(completed).length;
  const progress = Math.round((completedCount / totalModules) * 100);

  const handleQuizAnswer = (moduleId, correct) => {
    setQuizResults(prev => ({ ...prev, [moduleId]: correct }));
    if (correct) setCompleted(prev => ({ ...prev, [moduleId]: true }));
  };

  return (
    <div style={{ fontFamily: "var(--font-sans)", color: "var(--text-primary)", padding: "0 0 40px" }}>
      <h2 className="sr-only">Python OOP Course — Beginner to PhD</h2>

      {/* Header */}
      <div style={{ borderBottom: "0.5px solid var(--border)", paddingBottom: "20px", marginBottom: "24px" }}>
        <div style={{ fontSize: "22px", fontWeight: 500, marginBottom: "4px" }}>
          Python OOP — Beginner to PhD
        </div>
        <div style={{ fontSize: "14px", color: "var(--text-secondary)", marginBottom: "16px" }}>
          {totalModules} modules across 2 days · AI tutor included
        </div>

        {/* Progress bar */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div style={{ flex: 1, height: "6px", background: "var(--surface-0)", borderRadius: "3px", overflow: "hidden" }}>
            <div style={{ width: `${progress}%`, height: "100%", background: "#534AB7", borderRadius: "3px", transition: "width 0.3s" }} />
          </div>
          <div style={{ fontSize: "13px", color: "var(--text-secondary)", minWidth: "80px" }}>
            {completedCount}/{totalModules} done
          </div>
        </div>
      </div>

      {/* Day tabs */}
      <div style={{ display: "flex", gap: "8px", marginBottom: "24px" }}>
        {CURRICULUM.map((d, i) => (
          <button key={i} onClick={() => { setActiveDay(i); setActiveModule(null); }} style={{
            padding: "8px 20px", borderRadius: "8px", border: "0.5px solid var(--border)",
            background: activeDay === i ? d.color : "var(--surface-1)",
            color: activeDay === i ? "white" : "var(--text-secondary)",
            cursor: "pointer", fontSize: "13px", fontWeight: 500
          }}>
            {d.title.split(" — ")[0]}
          </button>
        ))}
      </div>

      {/* Module list + detail layout */}
      <div style={{ display: "grid", gridTemplateColumns: mod ? "280px 1fr" : "1fr", gap: "16px", alignItems: "start" }}>

        {/* Module list */}
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {!mod && (
            <div style={{ fontSize: "13px", color: "var(--text-secondary)", marginBottom: "8px" }}>
              {day.title.split(" — ")[1]}
            </div>
          )}
          {day.modules.map((m) => {
            const isActive = activeModule === m.id;
            const isDone = completed[m.id];
            return (
              <button key={m.id} onClick={() => { setActiveModule(m.id); setTab("code"); }} style={{
                display: "flex", alignItems: "flex-start", gap: "12px",
                padding: "12px 14px", borderRadius: "8px", textAlign: "left",
                border: isActive ? `2px solid ${day.color}` : "0.5px solid var(--border)",
                background: isActive ? "var(--surface-1)" : "var(--surface-2)",
                cursor: "pointer", transition: "all 0.15s"
              }}>
                <span style={{ fontSize: "20px", flexShrink: 0 }}>{m.icon}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: "13px", fontWeight: 500, color: "var(--text-primary)", marginBottom: "4px", lineHeight: 1.3 }}>
                    {m.title}
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap" }}>
                    <LevelBadge level={m.level} color={m.levelColor} bg={m.levelBg} />
                    <span style={{ fontSize: "11px", color: "var(--text-muted)" }}>{m.duration}</span>
                  </div>
                </div>
                {isDone && <span style={{ color: "#1D9E75", fontSize: "16px", flexShrink: 0 }}>✓</span>}
              </button>
            );
          })}
        </div>

        {/* Module detail */}
        {mod && (
          <div style={{ background: "var(--surface-2)", border: "0.5px solid var(--border)", borderRadius: "12px", padding: "24px" }}>
            {/* Module header */}
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "16px" }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "6px" }}>
                  <span style={{ fontSize: "24px" }}>{mod.icon}</span>
                  <div style={{ fontSize: "18px", fontWeight: 500 }}>{mod.title}</div>
                </div>
                <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                  <LevelBadge level={mod.level} color={mod.levelColor} bg={mod.levelBg} />
                  <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>{mod.duration}</span>
                </div>
              </div>
              <button onClick={() => setActiveModule(null)} style={{
                background: "none", border: "0.5px solid var(--border)", borderRadius: "6px",
                padding: "4px 10px", cursor: "pointer", color: "var(--text-secondary)", fontSize: "12px"
              }}>← Back</button>
            </div>

            {/* Concepts pills */}
            <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "16px" }}>
              {mod.concepts.map((c, i) => (
                <span key={i} style={{
                  padding: "3px 10px", background: "var(--surface-0)", border: "0.5px solid var(--border)",
                  borderRadius: "12px", fontSize: "11px", color: "var(--text-secondary)"
                }}>{c}</span>
              ))}
            </div>

            {/* Tabs */}
            <div style={{ display: "flex", gap: "0", marginBottom: "16px", border: "0.5px solid var(--border)", borderRadius: "8px", overflow: "hidden" }}>
              {["code", "explanation", "quiz", "tutor"].map(t => (
                <button key={t} onClick={() => setTab(t)} style={{
                  flex: 1, padding: "8px", background: tab === t ? "var(--surface-0)" : "transparent",
                  border: "none", borderRight: t !== "tutor" ? "0.5px solid var(--border)" : "none",
                  cursor: "pointer", fontSize: "12px", fontWeight: tab === t ? 500 : 400,
                  color: tab === t ? "var(--text-primary)" : "var(--text-secondary)"
                }}>
                  {t === "code" ? "Code" : t === "explanation" ? "Learn" : t === "quiz" ? "Quiz" : "AI Tutor"}
                </button>
              ))}
            </div>

            {tab === "code" && <CodeBlock code={mod.code} />}

            {tab === "explanation" && (
              <div>
                <div style={{ fontSize: "14px", lineHeight: 1.8, color: "var(--text-primary)", marginBottom: "16px" }}>
                  {mod.explanation}
                </div>
                <div style={{ padding: "14px 16px", background: "var(--surface-0)", borderRadius: "8px", border: "0.5px solid var(--border)" }}>
                  <div style={{ fontSize: "11px", fontWeight: 500, color: "var(--text-muted)", marginBottom: "8px", textTransform: "uppercase", letterSpacing: "0.05em" }}>Key concepts in this module</div>
                  {mod.concepts.map((c, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: "8px", padding: "4px 0" }}>
                      <span style={{ color: day.color, fontSize: "14px" }}>→</span>
                      <span style={{ fontSize: "13px", color: "var(--text-secondary)" }}>{c}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === "quiz" && (
              <Quiz
                quiz={mod.quiz}
                onAnswer={(correct) => handleQuizAnswer(mod.id, correct)}
              />
            )}

            {tab === "tutor" && (
              <AskClaude moduleTitle={mod.title} code={mod.code} />
            )}
          </div>
        )}

        {/* Overview when no module selected */}
        {!mod && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "12px" }}>
            {[
              { label: "Total modules", value: totalModules, color: "#534AB7" },
              { label: "Completed", value: completedCount, color: "#1D9E75" },
              { label: "Progress", value: `${progress}%`, color: "#BA7517" },
              { label: "Quizzes passed", value: Object.values(quizResults).filter(Boolean).length, color: "#185FA5" }
            ].map((stat, i) => (
              <div key={i} style={{ background: "var(--surface-1)", borderRadius: "8px", padding: "16px" }}>
                <div style={{ fontSize: "12px", color: "var(--text-muted)", marginBottom: "4px" }}>{stat.label}</div>
                <div style={{ fontSize: "24px", fontWeight: 500, color: stat.color }}>{stat.value}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Learning path guide (shown on overview) */}
      {!mod && (
        <div style={{ marginTop: "24px", padding: "20px", background: "var(--surface-1)", borderRadius: "12px", border: "0.5px solid var(--border)" }}>
          <div style={{ fontSize: "14px", fontWeight: 500, marginBottom: "12px" }}>Suggested learning path</div>
          <div style={{ display: "flex", gap: "0", overflowX: "auto" }}>
            {["Beginner (Day 1 AM)", "Intermediate (Day 1 PM)", "Advanced (Day 2 AM)", "PhD (Day 2 PM)"].map((step, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", flexShrink: 0 }}>
                <div style={{
                  padding: "8px 14px", borderRadius: "6px", fontSize: "12px",
                  background: ["#E1F5EE", "#E6F1FB", "#EEEDFE", "#FAEEDA"][i],
                  color: ["#0F6E56", "#185FA5", "#534AB7", "#BA7517"][i],
                  fontWeight: 500
                }}>{step}</div>
                {i < 3 && <span style={{ margin: "0 6px", color: "var(--text-muted)" }}>→</span>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}