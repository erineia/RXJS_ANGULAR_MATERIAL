import { from, Observable, Subscriber } from "rxjs";
import { filter, map } from "rxjs/operators";

let number = [1, 5, 10, 15, 20, 25, 30];

let souce = new Observable((Subscriber) => {
  let index = 0;
  let produtoValue = () => {
    Subscriber.next(number[index++]);
    if (index < number.length) {
      setTimeout(produtoValue, 500);
    } else {
      Subscriber.complete();
    }
  };
  produtoValue();
});

souce.pipe(map((n: number) => n * 2)).subscribe({
  next: (x: number) => {
    console.log(x);
  },
  error: (e: Error) => console.log(e),
  complete: () => console.log("Complete"),
});
souce.pipe(filter((n: number) => n > 4)).subscribe({
  next: (x: number) => {
    console.log(`filter: ${x}`);
  },
  error: (e: Error) => console.log(e),
  complete: () => console.log("Complete"),
});
