import { Component, OnInit } from '@angular/core';
import { CarouselModule } from 'primeng/carousel';

@Component({
  selector: 'app-reviews-container',
  imports: [CarouselModule],
  templateUrl: './reviews-container.component.html',
  styleUrl: './reviews-container.component.scss',
})
export class ReviewsContainerComponent implements OnInit {
  responsiveOptions: any[] | undefined;
  reviews = [
    {
      name: 'Anas Shaikh',
      reviewHead: 'A Flavorful Feast at Fast Food Wala, Malvani!',
      reviewText:
        'Had a great time at Fast Food Wala in Malvani! The FFW 3X Secret Burger Overloaded was packed with flavor, and the Chicken Chilly Garlic Noodles were perfectly spicy. A must-try for anyone craving tasty fast food! Highly recommend!',
      rating: 5,
      imgUrl: '',
    },
    {
      name: 'Md Abdul',
      reviewHead: 'Amazing Service!',
      reviewText:
        "The best service I've had and the tastiest Chinese food! The Volcano Rice and the crispy chicken and prawns were absolutely delicious.",
      rating: 5,
      imgUrl: '',
    },
    {
      name: 'Abdul Sharif',
      reviewHead: 'Amazing Experience at Fast Food Wala!',
      reviewText:
        "Brilliant ambiance, delicious food, and great prices—Fast Food Wala truly delivers. Keep up the excellent work; I'll definitely be coming back for more!",
      rating: 5,
      imgUrl: '',
    },
    {
      name: 'Ajay Jagtap',
      reviewHead: 'Best Restaurant in Malvani!',
      reviewText:
        'A must-visit spot with friendly staff and incredibly delicious food. Highly recommend checking it out for a great dining experience!',
      rating: 5,
      imgUrl: '',
    },
    {
      name: 'Sharo Sayed',
      reviewHead: 'Fast Food Wala is a must-visit!',
      reviewText:
        'Great service, amazing prices, and delicious food. I tried the Chicken Nuggets, Chicken Popcorn, Cheese Burst Pizza, and the FFW 3x Secret Burger Overloaded—everything was incredibly tasty!',
      rating: 4,
      imgUrl: '',
    },
    {
      name: 'Taiyaba Shaikh',
      reviewHead: 'A Must-Try for Food Lovers!',
      reviewText:
        "I've tried almost the entire menu at Fast Food Wala, and I can't complain about the taste or the generous portions. The pizzas and fried rice are a definite must-try!",
      rating: 5,
      imgUrl: '',
    },
    {
      name: 'Ejaz Khan',
      reviewHead: 'The Charm of Local Diners and Cafes',
      reviewText:
        'For a casual yet delicious meal, local diners and cafes are the perfect choice. These cozy spots are known for their comforting food and friendly service, offering a satisfying meal at an affordable price. A great place to relax and enjoy a hearty meal!',
      rating: 4,
      imgUrl: '',
    },
  ];
  ngOnInit(): void {
    this.responsiveOptions = [
      {
        breakpoint: '1400px',
        numVisible: 2,
        numScroll: 1,
      },
      {
        breakpoint: '1199px',
        numVisible: 3,
        numScroll: 1,
      },
      {
        breakpoint: '767px',
        numVisible: 2,
        numScroll: 1,
      },
      {
        breakpoint: '575px',
        numVisible: 1,
        numScroll: 1,
      },
    ];
  }
}
