"""Extract the two classroom tables from the original Card and Krueger survey.

Run with a new output directory, then compare the CSVs before updating them.
"""

import csv
from pathlib import Path
import sys

source = Path(__file__).resolve().parents[2] / 'parts' / 'part-0' / 'njmin' / 'public.dat'
chains = {'1': 'Burger King', '2': 'KFC', '3': 'Roy Rogers', '4': "Wendy's"}


def employment(full_time, part_time, managers):
    # See njmin/check.sas. A reported zero is different from a missing count.
    if '.' in (full_time, part_time, managers):
        return None
    return float(full_time) + 0.5 * float(part_time) + float(managers)


def prepare(destination):
    panel, changes = [], []
    stores = set()
    for line in source.read_text(encoding='ascii').splitlines():
        row = line.split()
        if len(row) != 46:
            raise ValueError('Expected 46 fields per restaurant')
        state = {'0': 'PA', '1': 'NJ'}[row[3]]
        # Sheet 407 occurs once in each state.
        store = f'{state}-{row[0]}'
        if store in stores:
            raise ValueError(f'Duplicate store {store}')
        stores.add(store)
        before = employment(*row[11:14])
        after = employment(*row[31:34])
        for wave, fte in [('before', before), ('after', after)]:
            panel.append([store, state, chains[row[1]], wave, fte])
        if state == 'NJ' and before is not None and after is not None:
            changes.append([store, round(after - before, 3)])

    destination.mkdir()
    with (destination / 'nj_changes.csv').open('x', newline='') as output:
        writer = csv.writer(output, lineterminator='\n')
        writer.writerow(['store', 'change_fte'])
        writer.writerows(changes)
    with (destination / 'stores.csv').open('x', newline='') as output:
        writer = csv.writer(output, lineterminator='\n')
        writer.writerow(['store', 'state', 'chain', 'wave', 'fte'])
        writer.writerows(panel)


if __name__ == '__main__':
    if len(sys.argv) != 2:
        raise SystemExit('Usage: python3 prepare.py NEW_DIRECTORY')
    prepare(Path(sys.argv[1]))
