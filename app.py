#! /usr/bin/env python3

import json
import sys

X = ['a', 'b', 'c',]

def intersect(a, b):
    i = []
    for x in a:
        if x in b:
            i += [x,]
    return i

def p(X):
    # Assume X = ['a', 'b', 'c',]
    return [[], ['a',], ['b',], ['a', 'b',], ['c',], ['a', 'c',], ['b', 'c',], X,]

def P(S):
    p2 = []
    if S == []:
        return p2
    p2 += P(S[1:])
    p2 += ([S[0]] + P(S[1:]))
    return p2

def bound(T):
    m = True
    while m:
        m = False
        for a in T:
            for b in T:
                if a + b not in T:
                    T += (a + b)
                    m = True
                if intersect(a, b) not in T:
                    T += (intersect(a, b))
                    m = True
    return set(T)

def top(n):
    if n != 3:
        print("Usage: python3 app.py 3")
        sys.exit(1)
    t = [[[], X]]
    S = p(X)
    P2 = P(S)
    for T in P2:
        t += bound(T)
        print(json.dumps(t))
        sys.stdout.flush()
    return set(t)

if __name__=="__main__":
    n = int(sys.argv[1])
    print(json.dumps(top(n)))

