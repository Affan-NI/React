
function printBye() {
  console.log("bye");
}

export default function Button2() {
  return (
    <div>
      <p onMouseOver={printBye}>
        this is for mouse over
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Cupiditate
        maiores provident dignissimos! Optio odit fugit, natus quos repudiandae,
        minima laborum, eveniet illo non modi deleniti labore quaerat molestiae
        in voluptatum!
      </p>
    </div>
  );
}
