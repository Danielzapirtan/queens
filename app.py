#! /usr/bin/env python3

import json
import sys

X = ['a', 'b', 'c',]

def union(a, b):
    u = a
    for x in b:
        if x not in a:
            u += x
    return u

def intersect(a, b):
    i = []
    for x in a:
        if x in b:
            i += [x,]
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
        y = x
        y.append(a)
        p2.append(y)
    return p2

def bound(T):
    m = True
    while m:
        m = False
        for a in T:
            for b in T:
                if union(a, b) not in T:
                    T += union(a, b)
                    m = True
                if intersect(a, b) not in T:
                    T += (intersect(a, b))
                    m = True
    return set(T)

def top(n):
    if n != 3:
        print("Usage: python3 app.py 3")
        sys.exit(1)
    S = P(X)
    print(json.dumps(S))
    sys.stdout.flush()
    return []
    t = [[[], X]]
    P2 = P(S)
    for T in P2:
        t += bound(T)
        print(json.dumps(t))
        sys.stdout.flush()
    return set(t)

if __name__=="__main__":
    n = int(sys.argv[1])
    print(json.dumps(top(n)))

