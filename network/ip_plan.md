# Module 2 - Network Design - IP Plan
Name: Aleeza Hafiz | Roll No: 024596
Given Block: 192.168.20.0/24

## VLSM - Largest Subnet First
Staff needs 50 devices, Developers 25, Guests 10.
So Staff gets biggest subnet, then Developers, then Guests.

| Subnet | Network Address | Subnet Mask | /Prefix | First Host | Last Host | Broadcast | Gateway |
|---|---|---|---|---|---|---|---|
| Staff (50 devices) | 192.168.20.0 | 255.255.255.192 | /26 | 192.168.20.1 | 192.168.20.62 | 192.168.20.63 | 192.168.20.1 |
| Developers (25 devices) | 192.168.20.64 | 255.255.255.224 | /27 | 192.168.20.65 | 192.168.20.94 | 192.168.20.95 | 192.168.20.65 |
| Guests (10 devices) | 192.168.20.96 | 255.255.255.240 | /28 | 192.168.20.97 | 192.168.20.110 | 192.168.20.111 | 192.168.20.97 |

## Developers Network in Packet Tracer
Topology: Star Topology
- 1 Switch in centre
- 3 PCs + 1 Server connected to switch
- PC1: 192.168.20.66, PC2: 192.168.20.67, PC3: 192.168.20.68, Server: 192.168.20.69
- Subnet Mask for all: 255.255.255.224, Gateway: 192.168.20.65

## Cables
- PC to Switch: Straight-through cable, because different types of devices connect.
- Switch to Server: Straight-through cable, same reason.
- Switch to Switch (if used): Crossover cable, because same type of devices.
- Router to Switch: Straight-through cable.

## Topology
Star Topology chosen.
Advantage: If one PC fails, other PCs still work. Easy to find fault.
Disadvantage: If the central switch fails, whole network stops.

## Test
Ping from PC1 to Server: ping 192.168.20.69 - Reply = Success
