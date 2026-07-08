""" 
sake = 1
gun = 0
water = -1

"""
import random

computer = random.choice([0,-1,1]) 
yourstr = (input("Enter your choice: "))
youdict = {"w":-1,"s":1,"g":0} 
reversedict = {1: "snake", -1:"water",0:"gun"}

you = youdict[yourstr]  

print(f"you choose {reversedict[you]} \n computer choose {reversedict[computer]}")

if computer == -1 and you == 1:
    print("You Win")
elif computer == -1 and you == 0:
    print("You Loose")
elif computer == -1 and you == -1:
    print("It's Draw")
elif computer == 0 and you == 0:
    print("It's Draw")
elif computer == 0 and you == -1:
    print("You win")
elif computer == 0 and you == 1:
    print("You loose")
elif computer == 1 and you == 1:
    print("It's Draw")
elif computer == 1 and you == -1:
    print("You win")
elif computer == 1 and you == 0:
    print("You loose")

else:
    print("Somenthing went wrong")




