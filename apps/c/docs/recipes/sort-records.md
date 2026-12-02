# Sort and search records

The comparator defines an order. `qsort` and `bsearch` do not know what a record means: they only use the sign of your callback's result.

```c [sort-records.c]
#include <stdio.h>
#include <stdlib.h>

struct student { int id; const char *name; };

static int compare_students(const void *a, const void *b)
{
    const struct student *left = a;
    const struct student *right = b;
    return (left->id > right->id) - (left->id < right->id);
}

static int compare_key(const void *key, const void *element)
{
    int id = *(const int *)key;
    const struct student *student = element;
    return (id > student->id) - (id < student->id);
}

int main(void)
{
    struct student students[] = { { 30, "Lin" }, { 10, "Ada" }, { 20, "Ken" } };
    size_t count = sizeof students / sizeof students[0];
    qsort(students, count, sizeof students[0], compare_students);
    for (size_t i = 0; i < count; ++i) printf("%d %s\n", students[i].id, students[i].name);
    int key = 20;
    const struct student *found = bsearch(&key, students, count,
                                         sizeof students[0], compare_key);
    if (found) printf("Found %s\n", found->name);
    return 0;
}
```

Output lists Ada, Ken, Lin in id order, followed by `Found Ken`. The three-way comparison avoids subtracting potentially large integers. `qsort` is not guaranteed stable. `bsearch` requires the array to be partitioned/ordered consistently with its comparator; for duplicate matches it does not promise the first one.
