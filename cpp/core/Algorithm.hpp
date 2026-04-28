#pragma once
#include "ActionPacket.hpp"
#include <vector>

class Algorithm {
public:
    virtual ~Algorithm() = default;
    virtual void initialize(std::vector<int> data) = 0;
    virtual ActionPacket step() = 0;
    virtual bool finished() const = 0;
    virtual void reset() = 0;
    virtual int  getMemoryBytes()    const { return 0; }
    virtual int  getRecursionDepth() const { return 0; }
    virtual int  getUnstableCount()  const { return 0; }

protected:
    std::vector<int> arr;
    int comparisons  = 0;
    int swaps        = 0;
    int steps        = 0;
    int unstable     = 0;
    bool done        = false;
};