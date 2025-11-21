/**
 * Define the Course and Assignment concepts using the class notations
 */

// ASSIGNMENT
class Assignment { // defining the class, creating it as a template for objects to follow
    constructor(title, dueDate) { // constructor function for objects to be created
        this.title = title;
        this.dueDate = dueDate;
    }

    printAssignment() { // within classes, functions don't have to have "prototype" to have the function be usable within the object
        console.log('   Title: ' + this.title + ' | Due Date: ' + this.dueDate);
    }
}

// COURSE
class Course { // defining the class
    constructor(courseName, instructor, creditHours, assignments) { // constructor (create object with this function)
        this.courseName =  courseName;
        this.instructor = instructor;
        this.creditHours = creditHours;
        this.assignments = assignments;
    }

    courseInfo() { // displaying information, again without need for "= function" or "prototype"
        console.log('Course: ' + this.courseName + 
                ' | Instructor: ' + this.instructor + 
                ' | Credit Hours: ' + this.creditHours);
        console.log('Assignments >>>');
    for (let a of this.assignments) // referencing other methods in other classes is the same as with constructor functions
        a.printAssignment(); 
    }
}
// create the objects using the classes
let a1 = new Assignment('Project Proposal', 'Jan 15');
let a2 = new Assignment('Midterm Report', 'Feb 20');
let a3 = new Assignment('Final Report', 'Mar 30');
let a4 = new Assignment('Presentation', 'Apr 10');


let c1 = new Course('Software Engineering', 'Dr. Pepper', 3, [a1, a2]);
let c2 = new Course('Data Science', 'Dr. Evil', 6, [a3, a4]);;

c1.courseInfo();
c2.courseInfo();
