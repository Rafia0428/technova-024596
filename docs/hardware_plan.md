# Module 1 - Hardware and OS Plan
Name: Aleeza Hafiz | Roll No: 024596

## My Lab PC
CPU: Intel Core i5 (Lab PC), RAM: 8 GB, Storage: 256 GB SSD, Motherboard: HP Laptop Board

## 1. Staff Workstation - Budget PKR 120,000

| Component | Your Choice | Reason | Approximate Price (PKR) |
|---|---|---|---|
| CPU | Intel Core i5-12400 | Fast for Office, browsing and coding, good value | 38,000 |
| Motherboard | B660M DDR4 | Stable, supports M.2 SSD and 2 RAM slots | 22,000 |
| RAM | 16 GB DDR4 (2x8GB) | Smooth multitasking, Office + Browser + VS Code | 14,000 |
| Storage | 512 GB NVMe SSD | Very fast boot and file opening | 28,000 |
| Power Supply | 550W 80+ Bronze | Safe, stable power, future upgrade possible | 13,000 |
| **Total** | | | **115,000** |

## 2. Small Server - Budget PKR 300,000

| Component | Your Choice | Reason | Approximate Price (PKR) |
|---|---|---|---|
| CPU | Intel Xeon / Core i7-12700 | Handles many users and services together | 85,000 |
| Motherboard | B760 Server Board | More SATA, LAN and RAM slots | 38,000 |
| RAM | 32 GB DDR4 (2x16GB) | Server needs more RAM for VM and files | 28,000 |
| Storage | 1 TB NVMe SSD + 2 TB HDD | SSD for OS, HDD for backup and file share | 85,000 |
| Power Supply | 650W 80+ Gold | Reliable 24/7 running, protects data | 22,000 |
| **Total** | | | **258,000** |

## 3. OS Plan for Developers

I choose **Windows with a Linux Virtual Machine (VirtualBox / Docker)**.

Reason: Developers can use MS Office and Windows tools, and also learn Linux server commands in the VM without risk to the main PC. If Linux crashes, only the VM is affected, not Windows.

Risk: VM is a little slower than real Linux, and needs more RAM, so we used 16 GB RAM in the workstation.

## Conclusion
Both builds are inside budget. Workstation is for daily office work, server is stronger for 24/7 file sharing, website hosting and backups.
