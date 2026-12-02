#include "stats.hpp"
namespace fieldguide {
    int total(std::span<const int> values) {
        int result = 0;
        for (int value : values) result += value;
        return result;
    }
}
