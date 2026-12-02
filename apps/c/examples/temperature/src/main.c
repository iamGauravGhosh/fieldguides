#include "temperature.h"
#include <stdio.h>

int main(void)
{
    printf("20.0 C = %.1f F\n", temperature_to_fahrenheit(20.0));
    printf("212.0 F = %.1f C\n", temperature_to_celsius(212.0));
    return 0;
}
