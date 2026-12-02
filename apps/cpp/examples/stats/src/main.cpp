#include "stats.hpp"
#include <array>
#include <iostream>
int main() {
    const std::array values{10, 20, 30};
    std::cout << "Total: " << fieldguide::total(values) << '\n';
}
