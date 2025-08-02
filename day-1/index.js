// const heading = document.createElement("h1");
// const heading2 = document.createElement("h2");
// const heading3 = document.createElement("h2");
// heading.innerHTML = "Hello this is praneeth";
// heading2.innerHTML = "This is from JavaScript!!";
// heading3.innerHTML = "Today am going to learn React";
// const root = document.getElementById("root");
// root.appendChild(heading);
// root.appendChild(heading2);
// root.appendChild(heading3);

 const heading1 = React.createElement("h1" ,{},"Hello this is from React");  // {} -->> this is the place where you can give the attributes to this class like id and classes.....
      const root = ReactDOM.createRoot(document.getElementById("root"));
      root.render(heading1)// render responsibility was take the object and convert in actual tag that we are pushing

// here now we are going to see the how we can create a nested 
//

// <div id="parent">
//   <div id=child>
//     <h1>I'm h1 Tag</h1>
//     <h2>I'm h2 Tag</h2>
//   </div>
//   <div id=child2>
//     <h1>I'm h1 Tag</h1>
//     <h2>I'm h2 Tag</h2>
//   </div>
// </div>

// ReactElement(Object) => HTML(Browser Understands)


// const parent = React.createElement('div', { id: 'parent' }, [
//   React.createElement('div', { id: 'child' }, [
//     React.createElement('h1', {}, "I'm h1 Tag"),
//     React.createElement('h2', {}, "I'm h2 Tag"),
//   ]),
//   React.createElement('div', { id: 'child2' }, [
//     React.createElement('h1', {}, "I'm h1 Tag"),
//     React.createElement('h2', {}, "I'm h2 Tag"),
//   ]),
// ]);

// JSX

// console.log(parent);

// const heading = React.createElement(
//   'h1',
//   { id: 'heading', className: 'head' },
//   'Hello World from React!'
// ); // It's the job of Core React to create an element i.e, heading in this case

// React Element is normal JavaScript Object{}

// console.log(heading); // object

// const root = ReactDOM.createRoot(document.getElementById('root')); // It's the job of ReactDOM to create root i.e, heading in this case, bcz root is a dom element which is rendered to be on browser. This root is the place where all React code will run.

// root.render(heading);
// root.render(parent);

// In React, Render is the technique that can redirect a page with the help of function render(). Most importantly, render a function we can use to define the HTML code within the HTML element. It helps to display certain views in the UI using certain logic defined in the render function and returns the output.

