#! /usr/bin/env python3

import json
import sys

X = ['a', 'b', 'c',]

def union(a, b):
    u = []
    for x in a:
        u.append(x)
    for x in b:
        if x not in u:
            u.append(x)
    u.sort()
    return u

def intersect(a, b):
    i = []
    for x in a:
        if x in b:
            i.append(x)
    i.sort()
    return i

def P(S):
    if S == []:
        return [[]]
    a = S[0]
    b = P(S[1:])
    p2 = []
    for x in b:
        p2.append(x)
    for x in b:
        y = []
        for t in x:
            y.append(t)
        y.append(a)
        p2.append(y)
    return p2

def unique(T):
    t = []
    T.sort()
    for s in T:
        s1 = s
        if s1 not in t:
            t.append(s1)
    t.sort()
    return t

def bound(T):
    U = []
    T.sort()
    for x in T:
        x.sort()
        U.append(unique(x))
    m = True
    while m:
        m = False
        for a in U:
            for b in U:
                u = union(a, b)
                u.sort()
                if u not in U:
                    U.append(unique(u))
                    m = True
                i = intersect(a, b)
                i.sort()
                if i not in U:
                    U.append(unique(i))
                    m = True
    U.sort()
    return unique(U)

def top(n):
    if n != 3:
        print("Usage: python3 app.py 3")
        sys.exit(1)
    S = P(X)
    t = []
    P2 = P(S)
    for T in P2:
        U = bound(T)
        if U not in t:
            if [] in U and X in U:
                t.append(U)
    return unique(t)

if __name__=="__main__":
    n = int(sys.argv[1])
    print(len(top(n)))

