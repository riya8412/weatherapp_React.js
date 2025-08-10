#include <iostream>
using namespace std;
class Animal {
    public:
Animal(){
    cout<<"animal is called"<<endl;
}
 void sound(){
    cout<<"animal makes the sound"<<endl;
}
public:

    // virtual void sound() {
    //     std::cout << "Animal makes a sound.\n";
    // }
};

class Dog : public Animal {
   
public:
Dog(){
    cout<<"dog is called";
}
    void sound()  { // Using override keyword for clarity
        std::cout << "Dog barks.\n"<<endl;
    }
};

// class Cat   {
//      Dog d;
//      Animal a; 
    
// public:
// Cat (int a, int b ,int c ,int d): d(b)
// {
//     cout<<"cat is called";
// }    void sound()  {
//         std::cout << "Cat meows.\n";
//     }
// };

int main() {
//     Animal* myAnimal;

// Cat  myCat(1, 2, 3, 4);
// myCat.sound(); 
Animal ab;
ab.sound();

Animal* a;
Dog d;
a = & d;
a->sound();
    return 0;
}